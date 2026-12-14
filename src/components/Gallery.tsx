"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Item = { src: string; alt: string };
type Labels = { open: string; close: string; prev: string; next: string; dialog: string };

/**
 * Project photographs. Each one opens in a lightbox; where the browser supports view transitions
 * (and motion is allowed) the photo grows from its place in the grid into the lightbox and back.
 * Arrow keys move between photos, Escape closes, focus returns to the photo that opened it.
 */
export function Gallery({ items, labels }: { items: Item[]; labels: Labels }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const n = items.length;

  const animate = (update: () => void, name?: HTMLElement | null) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return update();
    if (name) name.style.viewTransitionName = "lb-photo";
    const t = document.startViewTransition(() => {
      if (name) name.style.viewTransitionName = "";
      update();
    });
    t.finished.finally(() => name && (name.style.viewTransitionName = ""));
  };

  const open = (i: number) =>
    animate(() => {
      flushSync(() => setIdx(i));
      dlg.current?.showModal();
    }, thumbs.current[i]);

  const close = useCallback(() => {
    const thumb = thumbs.current[idx];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce || !thumb) {
      dlg.current?.close();
      return;
    }
    const t = document.startViewTransition(() => {
      dlg.current?.close();
      thumb.style.viewTransitionName = "lb-photo";
    });
    t.finished.finally(() => (thumb.style.viewTransitionName = ""));
  }, [idx]);

  const step = useCallback((d: number) => setIdx((i) => (i + d + n) % n), [n]);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    const key = (e: KeyboardEvent) => {
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
      else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    el.addEventListener("keydown", key);
    return () => el.removeEventListener("keydown", key);
  }, [step, close]);

  const cur = items[idx];
  return (
    <>
      <ul className="mt-16 grid gap-4 sm:grid-cols-2">
        {items.map((g, i) => {
          // an odd last photo takes the full row, so the grid never ends on a gap
          const wide = n % 2 === 1 && i === n - 1;
          return (
            <li key={g.src} className={wide ? "sm:col-span-2" : undefined}>
              <button
                type="button"
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                className="gal-thumb photo"
                style={{ aspectRatio: wide ? "21 / 9" : "4 / 3" }}
                data-m="scan"
                aria-label={`${labels.open}: ${g.alt}`}
                onClick={() => open(i)}
              >
                <Image src={g.src} alt="" fill quality={80} sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 640px) 33vw, 100vw"} />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog ref={dlg} className="lightbox" aria-label={labels.dialog} onClose={() => thumbs.current[idx]?.focus()}>
        {cur && (
          <figure className="lb-fig">
            <div className="lb-img" style={{ viewTransitionName: "lb-photo" }}>
              <Image key={cur.src} src={cur.src} alt={cur.alt} fill quality={85} sizes="92vw" />
            </div>
            <figcaption className="lb-cap">
              <span>{cur.alt}</span>
              <span className="tnum" dir="ltr">
                {idx + 1} / {n}
              </span>
            </figcaption>
          </figure>
        )}
        <div className="lb-bar">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => step(-1)} aria-label={labels.prev}>
            {labels.prev}
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => step(1)} aria-label={labels.next}>
            {labels.next}
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={close} autoFocus>
            {labels.close}
          </button>
        </div>
      </dialog>
    </>
  );
}
