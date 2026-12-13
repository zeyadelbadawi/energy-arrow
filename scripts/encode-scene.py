#!/usr/bin/env python3
"""Encode one generated shot into a scroll-scrubbed scene.

Usage:
  python3 scripts/encode-scene.py SHOT.mp4 OUT_DIR [--end-frame N] [--reverse] [--focal 0.5] [--sharpen 0.5] [--draft]

Writes to OUT_DIR (e.g. public/videos/home.section.r1/):
  desktop.mp4   1920x1080 16:9, CRF 26
  mobile.mp4    864x1080 4:5 crop around --focal, CRF 27
  poster.avif / poster.webp      first frame (16:9), mobile-poster.* (4:5)
  manifest.json                  fps, frameCount, timing[], per-variant decode index

Encoding rules (see the scroll-animation playbook, section 4):
  -g 6 -keyint_min 6 -sc_threshold 0 -bf 0, +faststart, yuv420p, avc1.
  Frame i is sample i and is shown at i / fps; the player depends on this.
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import struct
import subprocess
import sys

import numpy as np

X264 = [
    "-c:v", "libx264", "-preset", "slow",
    "-g", "6", "-keyint_min", "6", "-sc_threshold", "0", "-bf", "0",
    "-profile:v", "high", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-tag:v", "avc1",
]


def run(cmd: list[str]) -> bytes:
    return subprocess.run(cmd, check=True, capture_output=True).stdout


def probe_fps(path: str) -> float:
    out = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
               "stream=r_frame_rate", "-of", "csv=p=0", path]).decode().strip()
    num, den = out.split("/")
    return float(num) / float(den)


def count_frames(path: str) -> int:
    out = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets",
               "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", path])
    return int(out.decode().strip())


def encode(src: str, dst: str, vf: str, crf: int, fps: float) -> None:
    run(["ffmpeg", "-y", "-v", "error", "-i", src, "-an", "-vf", vf, "-r", f"{fps:g}",
         *X264, "-crf", str(crf), dst])


def boxes(buf: bytes, start: int, end: int):
    i = start
    while i + 8 <= end:
        size, kind = struct.unpack(">I4s", buf[i:i + 8])
        header = 8
        if size == 1:
            size = struct.unpack(">Q", buf[i + 8:i + 16])[0]
            header = 16
        elif size == 0:
            size = end - i
        yield kind.decode("latin1"), i + header, i + size
        i += size


def find_avcc(path: str) -> bytes:
    """Walk moov/trak/mdia/minf/stbl/stsd/avc1/avcC and return the record."""
    buf = open(path, "rb").read()

    def walk(start: int, end: int, chain: list[str]):
        for kind, body, stop in boxes(buf, start, end):
            if kind != chain[0]:
                continue
            if len(chain) == 1:
                return body, stop
            if kind == "stsd":
                return walk(body + 8, stop, chain[1:])  # version/flags + entry count
            if kind == "avc1":
                return walk(body + 78, stop, chain[1:])  # VisualSampleEntry fields
            found = walk(body, stop, chain[1:])
            if found:
                return found
        return None

    found = walk(0, len(buf), ["moov", "trak", "mdia", "minf", "stbl", "stsd", "avc1", "avcC"])
    if not found:
        raise SystemExit(f"avcC not found in {path}")
    return buf[found[0]:found[1]]


def decode_index(path: str) -> dict:
    avcc = find_avcc(path)
    codec = "avc1.%02x%02x%02x" % (avcc[1], avcc[2], avcc[3])
    out = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
               "packet=pos,size,flags,pts", "-of", "json", path])
    packets = json.loads(out)["packets"]
    packets.sort(key=lambda p: int(p["pts"]))
    samples = [[int(p["pos"]), int(p["size"])] for p in packets]
    keys = [i for i, p in enumerate(packets) if "K" in p["flags"]]
    return {"codec": codec, "description": base64.b64encode(avcc).decode(), "keys": keys, "samples": samples}


def timing_curve(path: str, frames: int, floor: float = 3.0,
                 ease_in: float = 0.06, ease_out: float = 0.12, ease_min: float = 0.3) -> list[float]:
    """Even camera speed per scroll: cumulative frame change, eased at the ends."""
    w, h = 192, 108
    raw = run(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={w}:{h},format=gray",
               "-f", "rawvideo", "-"])
    arr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)
    n = arr.shape[0]
    if n != frames:
        print(f"warning: decoded {n} frames, expected {frames}", file=sys.stderr)
    diff = np.abs(arr[1:] - arr[:-1]).mean(axis=(1, 2))
    step = np.maximum(diff, floor)
    # ease: shrink steps near both ends so the camera settles into the hold
    t = np.linspace(0, 1, len(step))
    k = np.ones_like(step)
    if ease_in > 0:
        m = t < ease_in
        k[m] = ease_min + (1 - ease_min) * (t[m] / ease_in) ** 2
    if ease_out > 0:
        m = t > 1 - ease_out
        k[m] = ease_min + (1 - ease_min) * ((1 - t[m]) / ease_out) ** 2
    # slower camera at the ends = more scroll per frame, i.e. larger steps in timing
    step = step / k
    cum = np.concatenate([[0.0], np.cumsum(step)])
    cum /= cum[-1]
    return [round(float(x), 5) for x in cum[:n]]


def still(src: str, dst_base: str, vf: str) -> None:
    run(["ffmpeg", "-y", "-v", "error", "-i", src, "-frames:v", "1", "-vf", vf,
         "-c:v", "libaom-av1", "-still-picture", "1", "-crf", "30", f"{dst_base}.avif"])
    run(["ffmpeg", "-y", "-v", "error", "-i", src, "-frames:v", "1", "-vf", vf,
         "-quality", "82", f"{dst_base}.webp"])


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("shot")
    ap.add_argument("out")
    ap.add_argument("--reverse", action="store_true", help="play the shot backwards")
    ap.add_argument("--end-frame", type=int, default=None, help="keep source frames 0..N only")
    ap.add_argument("--focal", type=float, default=0.5, help="phone crop centre, 0..1 of width")
    ap.add_argument("--focal-y", type=float, default=0.5)
    ap.add_argument("--fps", type=float, default=24)
    ap.add_argument("--draft", action="store_true", help="960x540 / 432x540, CRF 33")
    ap.add_argument("--id", default=None)
    ap.add_argument("--sharpen", type=float, default=0.0, help="unsharp amount after scaling, e.g. 0.5")
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)
    pre = f"trim=end_frame={args.end_frame + 1},setpts=PTS-STARTPTS," if args.end_frame is not None else ""
    pre += "reverse," if args.reverse else ""
    dw, dh = (960, 540) if args.draft else (1920, 1080)
    mw, mh = (432, 540) if args.draft else (864, 1080)
    dcrf, mcrf = (33, 34) if args.draft else (26, 27)

    post = f",unsharp=5:5:{args.sharpen}:5:5:0" if args.sharpen else ""
    desktop_vf = f"{pre}scale={dw}:{dh}:force_original_aspect_ratio=increase:flags=lanczos,crop={dw}:{dh}{post}"
    mobile_vf = (f"{pre}crop=ih*4/5:ih:(iw-ih*4/5)*{args.focal}:0,"
                 f"scale={mw}:{mh}:flags=lanczos{post}")

    desktop = os.path.join(args.out, "desktop.mp4")
    mobile = os.path.join(args.out, "mobile.mp4")
    encode(args.shot, desktop, desktop_vf, dcrf, args.fps)
    encode(args.shot, mobile, mobile_vf, mcrf, args.fps)

    frames = count_frames(desktop)
    mframes = count_frames(mobile)
    if frames != mframes:
        raise SystemExit(f"frame count mismatch: desktop {frames}, mobile {mframes}")

    # posters are the first frame of the encoded files
    still(desktop, os.path.join(args.out, "poster"), "null")
    still(mobile, os.path.join(args.out, "mobile-poster"), "null")

    timing = timing_curve(desktop, frames)
    variants = []
    for name, path, w, h in (("desktop", desktop, dw, dh), ("mobile", mobile, mw, mh)):
        variants.append({
            "name": name, "width": w, "height": h, "src": os.path.basename(path),
            "poster": "poster" if name == "desktop" else "mobile-poster",
            "bytes": os.path.getsize(path), "decode": decode_index(path),
        })
        if len(variants[-1]["decode"]["samples"]) != frames:
            raise SystemExit(f"{name}: sample count != frame count")

    manifest = {
        "id": args.id or os.path.basename(os.path.normpath(args.out)),
        "kind": "video",
        "fps": args.fps,
        "frameCount": frames,
        "focal": {"x": args.focal, "y": args.focal_y},
        "variants": variants,
        "timing": timing,
    }
    with open(os.path.join(args.out, "manifest.json"), "w") as f:
        json.dump(manifest, f, separators=(",", ":"))
    for v in variants:
        print(f"{v['name']}: {v['width']}x{v['height']} {v['bytes'] / 1e6:.2f} MB, "
              f"{frames} frames, {len(v['decode']['keys'])} keys, codec {v['decode']['codec']}")


if __name__ == "__main__":
    main()
