"use client";

import { useEffect, useRef } from "react";
import { SCENE_BASE, readyKey, type BootScene, type SceneManifest } from "@/lib/scene";
import { sceneStore } from "./store";
import type { FrameEngine } from "./engine";

/**
 * Drives the home scroll scene. Mounted inside the scene's media box; the poster <picture> and the
 * drawing (still tier) are server-rendered next to it. Nothing here re-renders on scroll: progress is
 * written to CSS custom properties (--seq-progress, --seq-hold) and data attributes.
 */
const WALK_MS = 55;
const WALK_SNAP = 0.35;
// scroll budget, in lvh: lead on the first frame, the move, a hold on the last frame
const LEAD = 12;
const MOVE = 230;
const HOLD = 70;

function tierRing(): number {
  const n = navigator as Navigator & { deviceMemory?: number };
  if (n.deviceMemory && n.deviceMemory <= 4) return 12;
  if (matchMedia("(pointer: coarse)").matches && innerWidth < 1024) return 18;
  return 24;
}

/** Same rules as the boot script, for in-app navigation to the home page (the boot script ran elsewhere). */
function startDownload(): BootScene {
  const d = document.documentElement;
  const variant = innerWidth / innerHeight < 0.9 ? "mobile" : "desktop";
  const listeners: (() => void)[] = [];
  const ctl = new AbortController();
  const S: BootScene = {
    variant,
    loaded: 0,
    total: 0,
    done: false,
    startedAt: performance.now(),
    on: (f) => listeners.push(f),
    abort: () => ctl.abort(),
  };
  const notify = () => listeners.forEach((f) => f());
  d.dataset.motion = "on";
  (async () => {
    try {
      const m: SceneManifest = await (await fetch(SCENE_BASE + "manifest.json", { signal: ctl.signal })).json();
      S.manifest = m;
      const v = m.variants.find((x) => x.name === variant) ?? m.variants[0];
      S.total = v.bytes;
      notify();
      const r = await fetch(SCENE_BASE + v.src, { signal: ctl.signal });
      if (!r.ok || !r.body) throw new Error("video " + r.status);
      const reader = r.body.getReader();
      const parts: Uint8Array[] = [];
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        S.loaded += value.byteLength;
        notify();
      }
      const out = new Uint8Array(S.loaded);
      let off = 0;
      for (const p of parts) {
        out.set(p, off);
        off += p.byteLength;
      }
      S.bytes = out.buffer;
      S.done = true;
    } catch (e) {
      S.error = String((e as Error)?.message ?? e);
    }
    notify();
  })();
  return S;
}

export function ScenePlayer({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const d = document.documentElement;
    const canvas = canvasRef.current!;
    const video = videoRef.current!;
    const section = canvas.closest<HTMLElement>("[data-scene]")!;
    const stage = section.querySelector<HTMLElement>(".scene-stage")!;
    const callouts = [...section.querySelectorAll<HTMLElement>("[data-at]")];
    sceneStore.reset();

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const low = !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || ""));
    const isScenePath = /^\/(en\/?)?$/.test(location.pathname);

    const goStatic = () => {
      window.__eaScene?.abort?.();
      d.dataset.motion = "off";
      section.style.removeProperty("--scene-vh");
      for (const c of callouts) {
        delete c.dataset.shown;
        c.removeAttribute("inert");
      }
      sceneStore.set({ phase: "static" });
    };

    if (reduced || low || !isScenePath || !("fetch" in window)) {
      goStatic();
      return;
    }

    let S = window.__eaScene;
    // The boot script only runs on a full page load of a scene path; adopt it if it is ours.
    if (!S || d.dataset.motion !== "on") S = window.__eaScene = startDownload();

    section.style.setProperty("--scene-vh", String(LEAD + MOVE + HOLD));
    sceneStore.set({ phase: "loading", loaded: S.loaded, total: S.total });

    let engine: FrameEngine | null = null;
    let disposed = false;
    let frameCount = 0;
    let timing: number[] | undefined;
    let want = 0;
    let walk = 0;
    let lastT = 0;
    let raf = 0;
    let lastP = -1;
    let lastHold = -1;
    let lastProgressAt = performance.now();
    let lastLoaded = S.loaded;

    // ── download progress, stall detection and the real line-speed check ──
    const onBoot = () => {
      if (disposed || !S) return;
      if (S.loaded !== lastLoaded) {
        lastLoaded = S.loaded;
        lastProgressAt = performance.now();
      }
      sceneStore.set({ loaded: S.loaded, total: S.total });
      if (S.error) goStatic();
      else if (S.done && S.bytes && S.manifest && !engine) start(S.manifest, S.bytes);
    };
    S.on(onBoot);
    const watch = window.setInterval(() => {
      if (!S || S.done || disposed) return;
      const now = performance.now();
      const elapsed = (now - S.startedAt) / 1000;
      if (now - lastProgressAt > 8000 || elapsed > 30) sceneStore.set({ stalled: true });
      // after 2.5 s of downloading, give up on motion if the rest would take more than 30 s
      if (elapsed > 2.5 && S.total > 0 && S.loaded > 0) {
        const rate = S.loaded / elapsed;
        if ((S.total - S.loaded) / rate > 30) goStatic();
      }
    }, 500);

    // ── scroll → frame ──
    const headerH = () => parseFloat(getComputedStyle(stage).top) || 0;
    function progress() {
      const travel = section.offsetHeight - stage.offsetHeight;
      if (travel <= 0) return 0;
      const top = section.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, (headerH() - top) / travel));
    }
    function onScroll() {
      const total = LEAD + MOVE + HOLD - 100;
      const fStart = LEAD / total;
      const fEnd = (LEAD + MOVE - 100) / total;
      const p = progress();
      const frames = Math.min(1, Math.max(0, (p - fStart) / (fEnd - fStart)));
      const hold = Math.min(1, Math.max(0, (p - fEnd) / (1 - fEnd)));
      if (Math.abs(frames - lastP) > 0.0005 || Math.abs(hold - lastHold) > 0.0005) {
        lastP = frames;
        section.style.setProperty("--seq-progress", frames.toFixed(4));
        section.toggleAttribute("data-past-copy", frames > 0.3);
        // marks reveal on one axis: 0..1 over the move, then 1..2 over the hold
        const t = frames < 1 ? frames : 1 + hold;
        for (const c of callouts) {
          const on = t >= Number(c.dataset.reveal ?? 0);
          if ((c.dataset.shown === "true") !== on) {
            c.dataset.shown = String(on);
            c.toggleAttribute("inert", !on);
          }
        }
      }
      if (Math.abs(hold - lastHold) > 0.0005) {
        lastHold = hold;
        section.style.setProperty("--seq-hold", hold.toFixed(4));
      }
      if (frameCount) {
        want = progressToPosition(frames, frameCount, timing);
        if (!raf) {
          lastT = performance.now();
          raf = requestAnimationFrame(step);
        }
      }
    }
    function step(now: number) {
      const dt = Math.min(64, now - lastT);
      lastT = now;
      const gap = want - walk;
      walk = Math.abs(gap) < WALK_SNAP ? want : walk + gap * (1 - Math.exp(-dt / WALK_MS));
      engine?.show(Math.round(walk));
      raf = walk !== want ? requestAnimationFrame(step) : 0;
    }
    let progressToPosition: (p: number, n: number, t?: number[]) => number = (p, n) => p * (n - 1);

    // callouts start hidden and inert until their reveal point
    for (const c of callouts) {
      c.dataset.shown = "false";
      c.setAttribute("inert", "");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // ── far from the screen: free the decoder and the ring ──
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) engine?.wake();
        else engine?.sleep();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(section);

    // ── smooth scroll (home only) ──
    let lenis: { scrollTo: (y: number, o?: object) => void; scroll: number; destroy: () => void; stop: () => void; start: () => void } | null = null;
    const onClick = (e: MouseEvent) => {
      if (!lenis || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || a.hasAttribute("download") || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      lenis.scrollTo(lenis.scroll, { immediate: true, force: true }); // drop the glide before the route changes
    };
    document.addEventListener("click", onClick, { capture: true });
    const unsubRelease = sceneStore.subscribe(() => {
      if (sceneStore.get().released && lenis) {
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        lenis.start();
      }
    });

    async function start(m: SceneManifest, bytes: ArrayBuffer) {
      const mod = await import("./engine");
      if (disposed) return;
      progressToPosition = mod.progressToPosition;
      const v = m.variants.find((x) => x.name === S!.variant) ?? m.variants[0];
      frameCount = m.frameCount;
      timing = m.timing;
      const cb = {
        onFirstFrame: () => {
          if (disposed) return;
          section.dataset.playing = "true";
          sceneStore.set({ phase: "ready" });
          try {
            sessionStorage.setItem(readyKey(v.name), "1");
          } catch {}
        },
        onFail: () => {
          if (disposed) return;
          if (engine && "VideoDecoder" in window && section.dataset.engine === "webcodecs") {
            // WebCodecs failed: fall back to the video element once.
            section.dataset.engine = "video";
            engine = mod.createVideoEngine(bytes, m.fps, m.frameCount, video, cb);
            engine.show(Math.round(walk));
            return;
          }
          goStatic();
        },
      };
      if (await mod.webCodecsSupported(v)) {
        section.dataset.engine = "webcodecs";
        engine = mod.createWebCodecsEngine(bytes, v, m.fps, canvas, tierRing(), cb);
      } else {
        section.dataset.engine = "video";
        engine = mod.createVideoEngine(bytes, m.fps, m.frameCount, video, cb);
      }
      if (disposed) return;
      lastP = -1;
      onScroll();
      walk = want;
      engine.show(Math.round(walk));

      if (!matchMedia("(pointer: coarse)").matches) {
        const { default: Lenis } = await import("lenis");
        if (disposed) return;
        const offset = -(parseFloat(getComputedStyle(d).getPropertyValue("--header-h")) * 16 || 72);
        lenis = new Lenis({ autoRaf: true, anchors: { offset } }) as unknown as typeof lenis;
        if (!sceneStore.get().released) lenis!.stop();
      }
    }

    onBoot();

    return () => {
      disposed = true;
      window.clearInterval(watch);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onClick, { capture: true });
      unsubRelease();
      io.disconnect();
      cancelAnimationFrame(raf);
      engine?.destroy();
      lenis?.destroy();
      // window.__eaScene is kept: coming back in this session reuses the downloaded bytes.
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="scene-canvas" aria-hidden="true" />
      <video ref={videoRef} className="scene-video" aria-hidden="true" muted playsInline tabIndex={-1} title={label} />
    </>
  );
}
