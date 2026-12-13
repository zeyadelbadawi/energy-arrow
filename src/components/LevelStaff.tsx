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
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
