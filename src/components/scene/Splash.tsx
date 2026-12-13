"use client";

import { useEffect, useRef } from "react";
import { readyKey } from "@/lib/scene";
import { sceneStore } from "./store";

/**
 * The splash gate for the home scene. Server-rendered and shown by CSS only while html[data-splash]
 * is "hold", "quick" or "leaving" — the boot script sets it before first paint, so the mark is there
 * from the first frame and scrolling is already locked. This component lets go only when the video is
 * in memory, the frame for the current scroll position is drawn, the fonts are loaded and the minimum
 * time has passed. A "continue" button appears only on a problem (no progress for 8 s, or a wait over 30 s).
 */
const MIN_FIRST = 2000;
const MIN_QUICK = 250;
const SCROLL_KEYS = new Set([" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", "Spacebar"]);

/** Make everything outside `keep` inert: at each level up to <body>, every sibling of the path. */
function inertOutside(keep: HTMLElement): HTMLElement[] {
  const done: HTMLElement[] = [];
  let node: HTMLElement | null = keep;
  while (node && node !== document.body) {
    const parent: HTMLElement | null = node.parentElement;
    if (!parent) break;
    for (const sib of parent.children) {
      if (sib !== node && sib instanceof HTMLElement && !sib.inert) {
        sib.inert = true;
        done.push(sib);
      }
    }
    node = parent;
  }
  return done;
}

export function Splash({ label, skip, loading }: { label: string; skip: string; loading: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = document.documentElement;
    const panel = panelRef.current!;
    d.dataset.splashJs = "1";
    let m = d.dataset.splash;
    if (!m && d.dataset.motion !== "off" && /^\/(en\/?)?$/.test(location.pathname)) {
      // in-app navigation to the home page: the boot script did not run here
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) m = "seen";
      else {
        const v = innerWidth / innerHeight < 0.9 ? "mobile" : "desktop";
        let quick = false;
        try {
          quick = sessionStorage.getItem(readyKey(v)) === "1";
        } catch {}
        m = quick ? "quick" : "hold";
      }
      d.dataset.splash = m;
    }
    if (m !== "hold" && m !== "quick") {
      sceneStore.set({ released: true });
      return;
    }
    const quick = m === "quick";
    const t0 = quick ? performance.now() : 0; // first visit: counted from navigation start
    const minMs = quick ? MIN_QUICK : MIN_FIRST;
    const inerted = inertOutside(panel);

    const block = (e: Event) => {
      if (e instanceof KeyboardEvent && !SCROLL_KEYS.has(e.key)) return;
      e.preventDefault();
    };
    const opts = { capture: true, passive: false } as const;
    window.addEventListener("wheel", block, opts);
    window.addEventListener("touchmove", block, opts);
    window.addEventListener("keydown", block, { capture: true });
    const unblock = () => {
      window.removeEventListener("wheel", block, opts);
      window.removeEventListener("touchmove", block, opts);
      window.removeEventListener("keydown", block, { capture: true });
      inerted.forEach((el) => (el.inert = false));
    };

    let fontsReady = !document.fonts;
    document.fonts?.ready.then(() => {
      fontsReady = true;
      check();
    });

    let released = false;
    let minTimer = 0;
    let leaveTimer = 0;
    function release() {
      if (released) return;
      released = true;
      unblock();
      // land at the top, or at the #hash target
      const id = decodeURIComponent(location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      const pad = parseFloat(getComputedStyle(d).scrollPaddingTop) || 0;
      window.scrollTo(0, target ? target.getBoundingClientRect().top + window.scrollY - pad : 0);
      d.dataset.splash = "leaving";
      sceneStore.set({ released: true });
      leaveTimer = window.setTimeout(() => (d.dataset.splash = "seen"), quick ? 400 : 700);
    }
    function check() {
      const s = sceneStore.get();
      const p = s.phase === "ready" ? 1 : s.total > 0 ? Math.min(0.97, s.loaded / s.total) : 0.04;
      panel.style.setProperty("--p", p.toFixed(3));
      if (skipRef.current) skipRef.current.hidden = !s.stalled;
      if (s.phase === "static") return release();
      if (s.phase !== "ready" || !fontsReady) return;
      const wait = minMs - (performance.now() - t0);
      if (wait > 0) {
        window.clearTimeout(minTimer);
        minTimer = window.setTimeout(check, wait);
        return;
      }
      release();
    }
    const unsub = sceneStore.subscribe(check);
    check();

    return () => {
      unsub();
      window.clearTimeout(minTimer);
      window.clearTimeout(leaveTimer);
      if (!released) unblock();
    };
  }, []);

  const onSkip = () => {
    window.__eaScene?.abort?.();
    document.documentElement.dataset.motion = "off";
    sceneStore.set({ phase: "static" });
  };

  return (
    <div ref={panelRef} className="splash" role="status" aria-label={loading}>
      <div className="splash-mark" aria-hidden="true">
        <span className="splash-mark-base" />
        <span className="splash-mark-fill" />
      </div>
      <div className="splash-datum" aria-hidden="true">
        <span className="splash-level">▽</span>
      </div>
      <p className="splash-label">{label}</p>
      <button ref={skipRef} type="button" className="splash-skip link" onClick={onSkip} hidden>
        {skip}
      </button>
    </div>
  );
}
