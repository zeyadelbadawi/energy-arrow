"use client";

import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

/**
 * Level staff: the in-page navigation for long pages, drawn as a surveyor's
 * staff with a ▽ level mark per section. A real <nav> of anchor links.
 */
export function LevelStaff({ lang, items }: { lang: Locale; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    // The active section is the last one whose top has passed 35% of the viewport;
    // above all of them, the first one (an observer band left the last one lit on the way back up).
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label={ui.onThisPage[lang]} className="staff">
      <p className="t-label mb-3">{ui.onThisPage[lang]}</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
