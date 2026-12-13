import Link from "next/link";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";

export type Crumb = { label: string; path?: string };

export function Breadcrumbs({ lang, items }: { lang: Locale; items: Crumb[] }) {
  const all: Crumb[] = [{ label: ui.home[lang], path: "/" }, ...items];
  return (
    <nav aria-label={ui.breadcrumb[lang]} className="crumbs">
      <ol>
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={i}>
              {last || !c.path ? (
                <span aria-current={last ? "page" : undefined}>{c.label}</span>
              ) : (
                <Link href={href(lang, c.path)}>{c.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
