/**
 * Scroll-linked motion, loaded after the page is idle and only where the markup asks for it.
 *
 * Most kinds only drive one CSS custom property, `--p` (0 → 1), on their container; globals.css
 * turns that into transforms and opacity per child with `clamp(0, var(--p) * n - i, 1)`. One
 * style write per frame, no per-element tweens, and nothing that triggers layout.
 *
 * Desktop (≥64rem, fine pointer) may pin a section. Phones never pin: scrubbed kinds become a
 * one-shot tween that plays when the section arrives, or stay as a short scrub without pinning.
 */
type Cleanup = () => void;

export async function initScroll(root: HTMLElement): Promise<Cleanup> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  const rtl = document.documentElement.dir === "rtl";
  const vh = window.innerHeight;
  const stillBelow = (el: Element) => el.getBoundingClientRect().top > vh * 0.9;
  const mm = gsap.matchMedia();
  const q = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

  /** Plays `--p` 0 → 1 once when the element arrives (phones, and anything not pinned). */
  const playOnce = (el: HTMLElement, duration: number, start = "top 80%") => {
    if (!stillBelow(el)) return;
    gsap.fromTo(el, { "--p": 0 }, { "--p": 1, duration, ease: "power2.out", scrollTrigger: { trigger: el, start, once: true } });
  };

  const ctx = gsap.context(() => {
    mm.add(
      {
        desk: "(min-width: 64rem) and (pointer: fine)",
        phone: "not ((min-width: 64rem) and (pointer: fine))",
      },
      (c) => {
        const desk = !!c.conditions?.desk;
        const undo: Cleanup[] = [];

        /* Cross-section: layers stack with their steps. Desktop pins the section and scrubs. */
        q("[data-m~='stack']").forEach((el) => {
          const n = Number(el.dataset.n || 5);
          el.style.setProperty("--n", String(n));
          if (desk) {
            gsap.set(el, { "--p": 0 });
            gsap.to(el, {
              "--p": 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 18%", end: `+=${n * 34}%`, scrub: 0.5, pin: true, anticipatePin: 1 },
            });
          } else {
            gsap.set(el, { "--p": stillBelow(el) ? 0 : 1 });
            playOnce(el, 2.2, "top 70%");
          }
        });

        /* Words light up as they are read. */
        q("[data-m~='lit']").forEach((el) => {
          const pinTarget = desk ? el.closest<HTMLElement>("[data-pin]") : null;
          gsap.set(el, { "--p": 0 });
          gsap.to(el, {
            "--p": 1,
            ease: "none",
            scrollTrigger: pinTarget
              ? { trigger: pinTarget, start: "top top+=10%", end: "+=110%", scrub: 0.4, pin: true, anticipatePin: 1 }
              : { trigger: el, start: "top 85%", end: "bottom 45%", scrub: 0.4 },
          });
        });

        /* Horizontal project track. Desktop: pinned, the cards slide with the page. Phones: a native
           swipe row; the ruler under it follows the swipe. */
        q("[data-m~='track']").forEach((sec) => {
          const row = sec.querySelector<HTMLElement>("[data-track-row]");
          if (!row) return;
          const dist = () => Math.max(0, row.scrollWidth - row.clientWidth);
          if (!desk) {
            const sync = () => sec.style.setProperty("--p", String(dist() ? Math.abs(row.scrollLeft) / dist() : 0));
            row.addEventListener("scroll", sync, { passive: true });
            undo.push(() => {
              row.removeEventListener("scroll", sync);
              sec.style.removeProperty("--p");
            });
            return;
          }
          row.scrollLeft = 0;
          sec.style.setProperty("--dir", rtl ? "1" : "-1");
          sec.dataset.live = "";
          gsap.set(sec, { "--p": 0 });
          const tw = gsap.to(sec, {
            "--p": 1,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top top",
              end: () => `+=${dist()}`,
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefresh: () => sec.style.setProperty("--dist", `${dist()}px`),
            },
          });
          /* Keyboard: a card tabbed into while off to the side brings the page to where it shows. */
          const cards = Array.from(row.children) as HTMLElement[];
          const focus = (e: FocusEvent) => {
            const i = cards.findIndex((c) => c.contains(e.target as Node));
            const st = tw.scrollTrigger;
            row.scrollLeft = 0;
            if (i < 0 || !st) return;
            const p = cards.length > 1 ? i / (cards.length - 1) : 0;
            window.scrollTo({ top: st.start + (st.end - st.start) * p, behavior: "instant" });
          };
          row.addEventListener("focusin", focus);
          undo.push(() => {
            row.removeEventListener("focusin", focus);
            delete sec.dataset.live;
            sec.style.removeProperty("--dir");
            sec.style.removeProperty("--dist");
          });
        });

        /* Delivery method: one active step at a time; the datum rail fills with the scroll. */
        q("[data-m~='method']").forEach((sec) => {
          const steps = Array.from(sec.querySelectorAll<HTMLElement>("[data-step]"));
          // Optional pictures that follow the steps (service pages): same index, same state.
          const media = Array.from(sec.querySelectorAll<HTMLElement>("[data-step-media] > *"));
          const n = steps.length;
          const setActive = (p: number) => {
            const a = Math.min(n - 1, Math.floor(p * n));
            const state = (i: number) => (i < a ? "done" : i === a ? "now" : "next");
            steps.forEach((s, i) => (s.dataset.state = state(i)));
            media.forEach((m, i) => (m.dataset.state = state(i)));
          };
          sec.dataset.live = "";
          gsap.set(sec, { "--p": 0 });
          setActive(0);
          gsap.to(sec, {
            "--p": 1,
            ease: "none",
            scrollTrigger: desk
              ? {
                  trigger: sec,
                  start: "top top+=6%",
                  end: `+=${n * 45}%`,
                  scrub: 0.4,
                  pin: true,
                  anticipatePin: 1,
                  onUpdate: (s) => setActive(s.progress),
                }
              : { trigger: sec.querySelector("[data-steps]") ?? sec, start: "top 70%", end: "bottom 60%", scrub: 0.4, onUpdate: (s) => setActive(s.progress) },
          });
          undo.push(() => {
            delete sec.dataset.live;
            [...steps, ...media].forEach((s) => delete s.dataset.state);
          });
        });

        /* Quality checklist: ticks fill in order with a progress line. */
        q("[data-m~='qa']").forEach((el) => {
          el.style.setProperty("--n", el.dataset.n || "4");
          if (desk) {
            gsap.set(el, { "--p": 0 });
            gsap.to(el, { "--p": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 55%", scrub: 0.5 } });
          } else {
            gsap.set(el, { "--p": stillBelow(el) ? 0 : 1 });
            playOnce(el, 1.8);
          }
        });

        /* Key figures count up once; the text only changes when the integer does. */
        q("[data-count]").forEach((el) => {
          if (!stillBelow(el)) return;
          const n = Number(el.dataset.count);
          const o = { v: 0 };
          let shown = 0;
          el.textContent = "0";
          gsap.to(o, {
            v: n,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              const r = Math.round(o.v);
              if (r !== shown) el.textContent = String((shown = r));
            },
            onComplete: () => void (el.textContent = String(n)),
            scrollTrigger: { trigger: el.closest("section") ?? el, start: "top 70%", once: true },
          });
        });

        /* Map: outline draws, then (desktop) routes run out from Riyadh and the pins land; same trigger as the counters. */
        q<SVGElement>("[data-m~='map']").forEach((fig) => {
          if (!stillBelow(fig)) return;
          const outline = fig.querySelector<SVGPathElement>("[data-outline]");
          const routes = Array.from(fig.querySelectorAll<SVGLineElement>("[data-route]"));
          const pins = fig.querySelectorAll("[data-pin]");
          const tl = gsap.timeline({ scrollTrigger: { trigger: fig.closest("section") ?? fig, start: "top 70%", once: true } });
          if (outline) {
            const len = outline.getTotalLength();
            tl.fromTo(
              outline,
              { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 },
              { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" },
            ).to(outline, { fillOpacity: 1, duration: 0.4, clearProps: "strokeDasharray,strokeDashoffset,fillOpacity" }, "-=0.3");
          }
          if (!desk) return;
          routes.forEach((r) => {
            const len = Math.hypot(r.x2.baseVal.value - r.x1.baseVal.value, r.y2.baseVal.value - r.y1.baseVal.value);
            gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
          });
          tl.to(routes, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out", stagger: 0.03 }, "-=0.4").from(
            pins,
            { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)", stagger: 0.03 },
            "-=0.45",
          );
        });

        if (!desk) return () => undo.forEach((u) => u());

        /* Depth: photos drift at their own speed (data-speed, in % of their height). */
        q("[data-m~='depth']").forEach((el) => {
          const s = Number(el.dataset.speed || 8);
          gsap.fromTo(
            el,
            { yPercent: -s / 2 },
            { yPercent: s / 2, ease: "none", force3D: true, scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        /* Domo work: three columns that travel at different speeds. */
        q("[data-m~='cols']").forEach((list) => {
          Array.from(list.children).forEach((col, i) => {
            const shift = [0, -9, 5][i % 3];
            if (!shift) return;
            gsap.fromTo(
              col,
              { yPercent: -shift / 2 },
              { yPercent: shift, ease: "none", force3D: true, scrollTrigger: { trigger: list, start: "top bottom", end: "bottom top", scrub: true } },
            );
          });
        });

        /* Page-head photo drifts slower than the page. */
        q(".ph-media").forEach((m) => {
          gsap.to(m, {
            yPercent: 12,
            ease: "none",
            force3D: true,
            scrollTrigger: { trigger: m.parentElement, start: "top top", end: "bottom top", scrub: true },
          });
        });
        return () => undo.forEach((u) => u());
      },
    );
  }, root);

  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener("load", refresh, { once: true });

  return () => {
    window.removeEventListener("load", refresh);
    mm.revert();
    ctx.revert();
  };
}
