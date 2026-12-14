"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, ui } from "@/content/ui";
import { company } from "@/content/company";
import { href, otherLocale, type Locale } from "@/lib/i18n";
import { DownloadIcon } from "./Icons";

/**
 * Sticky header. The current path is read from the layout segments, not from
 * `usePathname()`, so the server and client agree even though Arabic pages are
 * served through a rewrite.
 */
export function Header({ lang }: { lang: Locale }) {
  const segments = useSelectedLayoutSegments().filter((s) => !s.startsWith("("));
  const path = "/" + segments.join("/");
  const section = "/" + (segments[0] ?? "");
  const other = otherLocale(lang);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Steps aside while reading down, comes back on the first scroll up (and near the top).
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const d = y - last;
      if (Math.abs(d) < 6) return;
      // The home scroll scene sits under the header: keep the header while it is on screen.
      const scene = document.querySelector(".scene");
      const inScene = !!scene && scene.getBoundingClientRect().bottom > 0;
      setHidden(d > 0 && y > 320 && !inScene);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const isHome = path === "/";

  return (
    <header
      data-site-header
      data-scrolled={scrolled || undefined}
      data-hidden={(hidden && !open) || undefined}
      data-home={isHome || undefined}
      className="site-header sticky top-0 z-50"
    >
      <div className="wrap flex h-[var(--header-h)] items-center gap-6">
        <Link href={href(lang, "/")} className="flex shrink-0 items-center gap-3 no-underline">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mark.svg" alt="" width={34} height={42} className="h-[42px] w-auto" />
          <span className="leading-tight">
            <span className="block text-[1.05rem] font-semibold" lang="ar">{company.shortName.ar}</span>
            <span className="block text-[0.72rem] font-medium tracking-[0.02em] text-[var(--color-muted)]" lang="en">
              Energy Arrow
            </span>
            <span className="sr-only">{lang === "ar" ? "، " : ", "}{ui.home[lang]}</span>
          </span>
        </Link>

        <nav aria-label={ui.mainNav[lang]} className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = section === item.path;
              return (
                <li key={item.path}>
                  <Link
                    href={href(lang, item.path)}
                    aria-current={active ? (path === item.path ? "page" : "true") : undefined}
                    className="nav-link"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <Link
            href={href(other, path)}
            hrefLang={other}
            lang={other}
            className="nav-link font-medium"
            title={ui.langSwitchLabel[lang]}
          >
            {ui.langSwitch[lang]}
          </Link>
          <a href={company.profilePdf} download className="btn btn-primary btn-sm hidden md:inline-flex">
            <DownloadIcon />
            {ui.profilePdf[lang]}
          </a>
          <button
            type="button"
            className="btn btn-outline btn-sm lg:hidden"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            {ui.menu[lang]}
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="mobile-menu on-dark"
        aria-label={ui.mainNav[lang]}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between">
          <span className="font-semibold">{company.shortName[lang]}</span>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen(false)}>
            {ui.closeMenu[lang]}
          </button>
        </div>
        <nav className="wrap mt-6" aria-label={ui.mainNav[lang]}>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            <li>
              <Link href={href(lang, "/")} className="mobile-link" aria-current={isHome ? "page" : undefined} onClick={() => setOpen(false)}>
                {ui.home[lang]}
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.path}>
                <Link
                  href={href(lang, item.path)}
                  className="mobile-link"
                  onClick={() => setOpen(false)}
                  aria-current={section === item.path ? (path === item.path ? "page" : "true") : undefined}
                >
                  {item.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a href={company.profilePdf} download className="btn btn-primary">
              <DownloadIcon />
              {ui.profilePdf[lang]}
            </a>
            <Link href={href(other, path)} hrefLang={other} lang={other} className="btn btn-outline" onClick={() => setOpen(false)}>
              {ui.langSwitch[lang]}
            </Link>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
