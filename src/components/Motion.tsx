"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Section motion for every page, built to cost nothing on a mid-range phone:
 *  - Reveals are CSS transitions on opacity and `translate`, started by one IntersectionObserver,
 *    so the compositor runs them and the main thread does no per-frame work.
 *  - Only elements still below the fold are hidden, so nothing on screen at load blinks and the
 *    LCP element is never touched (the page head animates in CSS, see globals.css).
 *  - GSAP + ScrollTrigger load in their own chunk, after the page is idle, and only on pages that
 *    use them: the method line (scrubbed), key figures, the map draw and the head parallax (desktop).
 *  - Nothing runs with prefers-reduced-motion; hidden elements stay focusable (opacity, never visibility).
 */

const REVEAL = [
  "h2",
  ".level",
  ".t-lead",
  ".measure",
  ".scope-list > li",
  ".fact-sheet > *",
  ".facts-grid > div",
  ".key-figures > div",
  ".org-box",
  ".org-top",
  ".site-strip > *",
  ".btn",
  ".link",
  ".contact-line",
  ".tag",
  ".domo-cell",
  ".rule-top",
  ".method > li",
  ".schedule tbody tr",
  ".prevnext > *",
  '[data-anim="stagger"] > *',
  ".map-band dl > div",
  ".chains-band",
  ".datum-steps > li",
  ".photo",
  "form",
].join(",");

const STAGGER_MS = 70;
const MAX_STAGGER = 6;

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.getElementById("main");
    if (!root) return;

    const rich = matchMedia("(min-width: 64rem) and (pointer: fine)").matches;
    const vh = window.innerHeight;
    const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.92;
    const skip = rich ? ".page-head, .scene, [data-anim='map']" : ".page-head, .scene";

    /* 1. Reveals (no GSAP). */
    const found = Array.from(root.querySelectorAll<HTMLElement>(REVEAL)).filter((el) => !el.closest(skip));
    const set = new Set(found);
    const pending = new Set(
      found.filter((el) => {
        for (let p = el.parentElement; p && p !== root; p = p.parentElement) if (set.has(p)) return false;
        return below(el);
      }),
    );
    const timers: number[] = [];
    const show = (els: HTMLElement[]) => {
      els.forEach((el, i) => {
        if (!pending.delete(el)) return;
        io.unobserve(el);
        el.style.setProperty("--rv-d", `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
        el.dataset.rv = "in";
        // Drop the hooks once settled, so hover styles and later layout are untouched.
        timers.push(
          window.setTimeout(() => {
            delete el.dataset.rv;
            el.style.removeProperty("--rv-d");
            el.style.removeProperty("transition");
          }, 1900),
        );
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
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => {
      el.dataset.rv = "";
      io.observe(el);
    });
    // A jump (skip link, anchor, End key) can pass elements without them ever intersecting.
    let settle = 0;
    const onScroll = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        const passed = [...pending].filter((el) => el.getBoundingClientRect().bottom < 0);
        passed.forEach((el) => el.style.setProperty("transition", "none"));
        show(passed);
      }, 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    /* 2. GSAP parts, loaded only where needed. */
    const needsGsap =
      !!root.querySelector("[data-anim='steps'], [data-count]") || (rich && !!root.querySelector("[data-anim='map'], .ph-media"));
    let revert: (() => void) | undefined;
    let cancelled = false;
    const idle =
      "requestIdleCallback" in window
        ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 1500 })
        : (cb: () => void) => window.setTimeout(cb, 250);

    if (needsGsap)
      idle(async () => {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const rtl = document.documentElement.dir === "rtl";
        const vh2 = window.innerHeight;
        const stillBelow = (el: Element) => el.getBoundingClientRect().top > vh2 * 0.92;

        const ctx = gsap.context(() => {
          // Delivery method: the datum line draws with the scroll (the steps themselves reveal once, above).
          root.querySelectorAll<HTMLElement>("[data-anim='steps']").forEach((ol) => {
            const wrap = ol.parentElement;
            const rail = wrap?.querySelector<HTMLElement>(".ds-rail");
            if (!wrap || !rail || !stillBelow(ol)) return;
            const vertical = matchMedia("(max-width: 55.99rem)").matches;
            wrap.classList.add("is-anim");
            gsap.set(rail, vertical ? { scaleY: 0, transformOrigin: "50% 0%" } : { scaleX: 0, transformOrigin: rtl ? "100% 50%" : "0% 50%" });
            const tl = gsap.timeline({
              scrollTrigger: { trigger: ol, start: "top 85%", end: vertical ? "bottom 85%" : "top 45%", scrub: 0.6 },
            });
            tl.to(rail, { [vertical ? "scaleY" : "scaleX"]: 1, ease: "none" });
          });

          // Key figures count up once; the text only changes when the integer does.
          root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
            if (!stillBelow(el)) return;
            const n = Number(el.dataset.count);
            const o = { v: 0 };
            let shown = 0;
            el.textContent = "0";
            gsap.to(o, {
              v: n,
              duration: 1.4,
              ease: "power2.out",
              onUpdate: () => {
                const r = Math.round(o.v);
                if (r !== shown) el.textContent = String((shown = r));
              },
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            });
          });

          if (!rich) return;

          // Map (desktop): outline draws, routes run out from Riyadh, then the pins land.
          root.querySelectorAll<SVGElement>("[data-anim='map']").forEach((fig) => {
            if (!stillBelow(fig)) return;
            const outline = fig.querySelector<SVGPathElement>("[data-outline]");
            const routes = Array.from(fig.querySelectorAll<SVGLineElement>("[data-route]"));
            const pins = fig.querySelectorAll("[data-pin]");
            const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 78%", once: true } });
            if (outline) {
              const len = outline.getTotalLength();
              tl.fromTo(
                outline,
                { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 },
                { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" },
              ).to(outline, { fillOpacity: 1, duration: 0.5, clearProps: "strokeDasharray,strokeDashoffset,fillOpacity" }, "-=0.35");
            }
            routes.forEach((r) => {
              const len = Math.hypot(r.x2.baseVal.value - r.x1.baseVal.value, r.y2.baseVal.value - r.y1.baseVal.value);
              gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
            });
            tl.to(routes, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out", stagger: 0.035 }, "-=0.45").from(
              pins,
              { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)", stagger: 0.035 },
              "-=0.5",
            );
          });

          // Page-head photo drifts slower than the page (desktop).
          root.querySelectorAll<HTMLElement>(".ph-media").forEach((m) => {
            gsap.to(m, {
              yPercent: 12,
              ease: "none",
              force3D: true,
              scrollTrigger: { trigger: m.parentElement, start: "top top", end: "bottom top", scrub: true },
            });
          });
        }, root);

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
        revert = () => ctx.revert();
      });

    return () => {
      cancelled = true;
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
      timers.forEach((t) => window.clearTimeout(t));
      pending.forEach((el) => delete el.dataset.rv);
      revert?.();
    };
  }, [pathname]);

  return null;
}
