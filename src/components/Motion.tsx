"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Motion registry. Nothing moves unless the markup asks for it with `data-m="<kind>"`, and each
 * page asks for one signature and a couple of supporting moves (docs/MOTION-PLAN.html).
 *
 *  - One-shot kinds are CSS transitions (globals.css, "Motion primitives"). This file only flips
 *    `data-ms` from "pre" to "in" with one IntersectionObserver, so the compositor does the work.
 *    Only elements still below the fold are put in their "pre" state: nothing on screen at load
 *    blinks, and the LCP element is never hidden. `data-m-load` plays a first-screen element once
 *    on load instead (overlays only, never the content itself).
 *  - Scroll-linked kinds (scrub, pin, parallax, counters, the map) load GSAP in their own chunk
 *    after the page is idle, and only on pages that use them: see motion/scroll.ts.
 *  - Hover previews load only for a fine pointer: see motion/preview.ts.
 *  - Nothing runs with prefers-reduced-motion; hidden states use opacity/transform/clip, so content
 *    stays focusable and readable to assistive tech throughout.
 */

const ONCE = ["draw", "mask", "tick", "slats", "scan", "org", "fade", "dash", "glyph", "frame", "assemble", "rows", "ruler"];
const ONCE_SEL = ONCE.map((k) => `[data-m~="${k}"]`).join(",");
const SCROLL_SEL =
  "[data-m~='stack'],[data-m~='lit'],[data-m~='track'],[data-m~='method'],[data-m~='depth'],[data-m~='cols'],[data-m~='qa'],[data-count],[data-m~='map'],.ph-media";
const STAGGER_MS = 60;
const MAX_STAGGER = 6;

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.getElementById("main");
    if (!root) return;

    const vh = window.innerHeight;
    const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.9;

    /* 1. One-shot kinds. */
    const all = Array.from(root.querySelectorAll<HTMLElement>(ONCE_SEL));
    const onLoad = all.filter((el) => el.hasAttribute("data-m-load"));
    const pending = new Set(all.filter((el) => !el.hasAttribute("data-m-load") && below(el)));
    const show = (els: HTMLElement[]) => {
      els.forEach((el, i) => {
        if (!pending.delete(el)) return;
        io.unobserve(el);
        el.style.setProperty("--m-d", `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
        el.dataset.ms = "in";
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        if (hit.length) show(hit);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    pending.forEach((el) => {
      el.dataset.ms = "pre";
      io.observe(el);
    });
    onLoad.forEach((el) => (el.dataset.ms = "pre"));
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => onLoad.forEach((el) => (el.dataset.ms = "in"))));

    // A jump (skip link, anchor, End key) can pass elements without them ever intersecting.
    let settle = 0;
    const onScroll = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        const passed = [...pending].filter((el) => el.getBoundingClientRect().bottom < 0);
        passed.forEach((el) => {
          pending.delete(el);
          io.unobserve(el);
          el.dataset.ms = "skip";
        });
      }, 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* 2. Marquees run only while on screen. */
    const marquees = Array.from(root.querySelectorAll<HTMLElement>("[data-m~='marquee']"));
    const mo = new IntersectionObserver((entries) =>
      entries.forEach((e) => ((e.target as HTMLElement).dataset.run = e.isIntersecting ? "1" : "0")),
    );
    marquees.forEach((m) => mo.observe(m));

    /* 3. Lazy modules. */
    const cleanups: (() => void)[] = [];
    let cancelled = false;
    const idle =
      "requestIdleCallback" in window
        ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 1500 })
        : (cb: () => void) => window.setTimeout(cb, 250);

    if (root.querySelector(SCROLL_SEL))
      idle(async () => {
        const { initScroll } = await import("@/motion/scroll");
        if (cancelled) return;
        const stop = await initScroll(root);
        if (cancelled) stop();
        else cleanups.push(stop);
      });
    if (matchMedia("(hover: hover) and (pointer: fine)").matches && root.querySelector("[data-preview]"))
      idle(async () => {
        const { initPreview } = await import("@/motion/preview");
        if (!cancelled) cleanups.push(initPreview(root));
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
      all.forEach((el) => {
        delete el.dataset.ms;
        el.style.removeProperty("--m-d");
      });
      marquees.forEach((m) => delete m.dataset.run);
      cleanups.forEach((c) => c());
    };
  }, [pathname]);

  return null;
}
