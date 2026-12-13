import Link from "next/link";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";
import { ArrowIcon } from "./Icons";

/**
 * End-of-page wayfinding: one main next step plus one action, so a visitor is
 * never left without somewhere to go.
 */
export function Continue({
  lang,
  next,
  action,
}: {
  lang: Locale;
  next: { path: string; title: string; body: string };
  action?: { path: string; label: string };
}) {
  const act = action ?? { path: "/contact", label: ui.discussProject[lang] };
  return (
    <section className="continue on-dark" aria-labelledby="continue-h">
      <div className="wrap grid items-end gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:py-20">
        <div>
          <p className="level mb-5" id="continue-h">{ui.nextStep[lang]}</p>
          <Link href={href(lang, next.path)} className="continue-link group">
            <span className="t-h2 inline-flex items-baseline gap-4">
              {next.title}
              <span className="continue-arrow" aria-hidden="true"><ArrowIcon className="arrow-i size-7" /></span>
            </span>
            <span className="mt-3 block max-w-[52ch] text-[var(--color-ice)]">{next.body}</span>
          </Link>
        </div>
        <div className="md:justify-self-end">
          <Link href={href(lang, act.path)} className="btn btn-outline">
            {act.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
