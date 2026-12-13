/**
 * Frame engines for the scroll scene. Loaded after the page (dynamic import), never in the first bundle.
 *
 * WebCodecs engine (primary): slices samples straight out of the downloaded MP4 and decodes whole GOPs
 * (the file has a keyframe every 6 frames and no B-frames, so frame i is sample i at i / fps).
 * Decoded frames are kept as compact YUV copies in a ring around the position; the decoder's own
 * VideoFrames are closed at once. It only ever draws toward the target, so a late frame never steps back.
 *
 * Video engine (fallback): a muted <video> on a blob: URL, one seek in flight at a time.
 */
import type { SceneVariant } from "@/lib/scene";

export interface FrameEngine {
  show(i: number): void;
  sleep(): void;
  wake(): void;
  destroy(): void;
}

type Callbacks = { onFirstFrame: () => void; onFail: (reason: string) => void };

/** Binary search the frame whose timing ≤ p, plus the fraction to the next one. */
export function progressToPosition(p: number, frameCount: number, timing?: number[]): number {
  if (!timing || timing.length !== frameCount) return p * (frameCount - 1);
  if (p <= 0) return 0;
  if (p >= 1) return frameCount - 1;
  let lo = 0;
  let hi = frameCount - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (timing[mid] <= p) lo = mid;
    else hi = mid - 1;
  }
  if (lo >= frameCount - 1) return frameCount - 1;
  const a = timing[lo];
  const b = timing[lo + 1];
  return lo + (b > a ? (p - a) / (b - a) : 0);
}

function b64(s: string): Uint8Array {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function webCodecsSupported(v: SceneVariant): Promise<boolean> {
  if (typeof window === "undefined" || !("VideoDecoder" in window) || !("VideoFrame" in window)) return false;
  try {
    const r = await VideoDecoder.isConfigSupported({
      codec: v.decode.codec,
      description: b64(v.decode.description),
      codedWidth: v.width,
      codedHeight: v.height,
      optimizeForLatency: true,
    });
    return !!r.supported;
  } catch {
    return false;
  }
}

type Stored = { data: Uint8Array; format: VideoPixelFormat; w: number; h: number; layout: PlaneLayout[] };

export function createWebCodecsEngine(
  bytes: ArrayBuffer,
  v: SceneVariant,
  fps: number,
  canvas: HTMLCanvasElement,
  ringSize: number,
  cb: Callbacks,
): FrameEngine {
  const { samples, keys } = v.decode;
  const N = samples.length;
  const src = new Uint8Array(bytes);
  const description = b64(v.decode.description);
  const keySet = new Set(keys);
  const usPerFrame = 1e6 / fps;
  const ctx = canvas.getContext("2d", { alpha: false });
  canvas.width = v.width;
  canvas.height = v.height;

  const ring = new Map<number, Stored>();
  let decoder: VideoDecoder | null = null;
  let want = 0;
  let dir = 1;
  let lastDrawn = -1;
  let busy = false;
  let asleep = false;
  let dead = false;
  let errors = 0;
  let copies: Promise<void>[] = [];
  const firstTimer = window.setTimeout(() => {
    if (lastDrawn < 0 && !dead) fail("no first frame within 6 s");
  }, 6000);

  function fail(reason: string) {
    if (dead) return;
    destroy();
    cb.onFail(reason);
  }

  function keyBefore(i: number) {
    let lo = 0;
    let hi = keys.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (keys[mid] <= i) lo = mid;
      else hi = mid - 1;
    }
    return keys[lo];
  }
  function gopOf(i: number) {
    const start = keyBefore(i);
    const k = keys.indexOf(start);
    const end = k + 1 < keys.length ? keys[k + 1] - 1 : N - 1;
    return { start, end };
  }

  function makeDecoder() {
    decoder?.close?.();
    decoder = new VideoDecoder({
      output: (frame) => {
        const i = Math.round(frame.timestamp / usPerFrame);
        if (asleep || dead || ring.has(i)) {
          frame.close();
          return;
        }
        const rect = frame.visibleRect!;
        const size = frame.allocationSize();
        const data = new Uint8Array(size);
        const format = frame.format!;
        const p = frame
          .copyTo(data)
          .then((layout) => {
            ring.set(i, { data, format, w: rect.width, h: rect.height, layout });
            drawBest();
          })
          .catch(() => undefined)
          .finally(() => frame.close());
        copies.push(p);
      },
      error: () => {
        errors++;
      },
    });
    decoder.configure({
      codec: v.decode.codec,
      description,
      codedWidth: v.width,
      codedHeight: v.height,
      optimizeForLatency: true,
    });
  }

  function draw(i: number) {
    const s = ring.get(i);
    if (!s || !ctx) return;
    let vf: VideoFrame | null = null;
    try {
      vf = new VideoFrame(s.data, {
        format: s.format,
        codedWidth: s.w,
        codedHeight: s.h,
        timestamp: i * usPerFrame,
        layout: s.layout,
      });
      ctx.drawImage(vf, 0, 0, canvas.width, canvas.height);
    } catch {
      errors++;
    } finally {
      vf?.close();
    }
    const first = lastDrawn < 0;
    lastDrawn = i;
    if (first) {
      window.clearTimeout(firstTimer);
      cb.onFirstFrame();
    }
  }

  /** Draw the target, or the decoded frame nearest to it on the way from the last drawn one. */
  function drawBest() {
    if (dead || asleep) return;
    if (ring.has(want)) {
      if (lastDrawn !== want) draw(want);
      return;
    }
    let best = -1;
    let bestGap = Infinity;
    for (const i of ring.keys()) {
      const between = lastDrawn < 0 || (lastDrawn < want ? i > lastDrawn && i <= want : i < lastDrawn && i >= want);
      if (!between) continue;
      const gap = Math.abs(want - i);
      if (gap < bestGap) {
        best = i;
        bestGap = gap;
      }
    }
    if (best >= 0) draw(best);
  }

  function evict() {
    if (ring.size <= ringSize) return;
    const order = [...ring.keys()].sort((a, b) => Math.abs(b - want) - Math.abs(a - want));
    for (const i of order) {
      if (ring.size <= ringSize) break;
      if (i === lastDrawn) continue;
      ring.delete(i);
    }
  }

  /** The next GOP to decode: the target first, then ahead in the direction of travel, then a little behind. */
  function nextGop() {
    const ahead = Math.max(6, ringSize - 8);
    const order: number[] = [want];
    for (let k = 1; k <= ahead; k++) order.push(want + dir * k);
    for (let k = 1; k <= 6; k++) order.push(want - dir * k);
    for (const i of order) {
      if (i < 0 || i >= N) continue;
      if (!ring.has(i)) return gopOf(i);
    }
    return null;
  }

  async function pump() {
    if (busy || asleep || dead) return;
    const g = nextGop();
    if (!g) return;
    busy = true;
    try {
      if (!decoder || decoder.state !== "configured") makeDecoder();
      for (let i = g.start; i <= g.end; i++) {
        const [off, len] = samples[i];
        decoder!.decode(
          new EncodedVideoChunk({
            type: keySet.has(i) ? "key" : "delta",
            timestamp: i * usPerFrame,
            duration: usPerFrame,
            data: src.subarray(off, off + len),
          }),
        );
      }
      // Stall guard: a flush that never resolves counts as an error and resets the decoder.
      await Promise.race([
        decoder!.flush(),
        new Promise((_, rej) => window.setTimeout(() => rej(new Error("flush timeout")), 1500)),
      ]);
      await Promise.all(copies);
      copies = [];
    } catch {
      errors++;
      copies = [];
      try {
        decoder?.close();
      } catch {}
      decoder = null;
    }
    busy = false;
    if (errors > 4) {
      fail("decoder errors");
      return;
    }
    evict();
    drawBest();
    pump();
  }

  function show(i: number) {
    const t = Math.max(0, Math.min(N - 1, i));
    if (t === want) return;
    dir = t > want ? 1 : -1;
    want = t;
    drawBest();
    pump();
  }

  function sleep() {
    if (asleep || dead) return;
    asleep = true;
    ring.clear();
    try {
      decoder?.close();
    } catch {}
    decoder = null;
  }
  function wake() {
    if (!asleep || dead) return;
    asleep = false;
    pump();
  }
  function destroy() {
    dead = true;
    window.clearTimeout(firstTimer);
    ring.clear();
    try {
      decoder?.close();
    } catch {}
    decoder = null;
  }

  pump();
  return { show, sleep, wake, destroy };
}

export function createVideoEngine(
  bytes: ArrayBuffer,
  fps: number,
  frameCount: number,
  video: HTMLVideoElement,
  cb: Callbacks,
): FrameEngine {
  const url = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
  let target = 0;
  let shown = -1;
  let seeking = false;
  let ready = false;
  let dead = false;
  const firstTimer = window.setTimeout(() => {
    if (shown < 0 && !dead) {
      destroy();
      cb.onFail("video fallback: no frame within 6 s");
    }
  }, 6000);

  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.src = url;
  video.addEventListener(
    "loadeddata",
    () => {
      ready = true;
      seek();
    },
    { once: true },
  );
  video.addEventListener("error", () => {
    if (dead) return;
    destroy();
    cb.onFail("video element error");
  });

  function seek() {
    if (!ready || seeking || dead || target === shown) return;
    seeking = true;
    const i = target;
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(guard);
      seeking = false;
      const first = shown < 0;
      shown = i;
      if (first) {
        window.clearTimeout(firstTimer);
        cb.onFirstFrame();
      }
      seek();
    };
    const guard = window.setTimeout(done, 400);
    const rvfc = (video as { requestVideoFrameCallback?: (cb: () => void) => number }).requestVideoFrameCallback;
    if (typeof rvfc === "function") rvfc.call(video, () => done());
    else video.addEventListener("seeked", done, { once: true });
    // mid-frame, so rounding never lands on the neighbour
    video.currentTime = Math.min((frameCount - 1 + 0.5) / fps, (i + 0.5) / fps);
  }

  function show(i: number) {
    target = Math.max(0, Math.min(frameCount - 1, i));
    seek();
  }
  function destroy() {
    dead = true;
    window.clearTimeout(firstTimer);
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  }
  return { show, sleep() {}, wake() {}, destroy };
}
