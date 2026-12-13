import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import type { Locale } from "@/lib/i18n";

/** Inner-page header: breadcrumbs, a level mark, the H1 and a plain intro line. */
export function PageHead({
  lang,
  crumbs,
  kicker,
  title,
  intro,
  aside,
  children,
}: {
  lang: Locale;
  crumbs: Crumb[];
  kicker?: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="page-head">
      <div className="wrap pt-8 pb-14 md:pt-10 md:pb-20">
        <Breadcrumbs lang={lang} items={crumbs} />
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            {kicker && <p className="level mb-5">{kicker}</p>}
            <h1 className="t-display max-w-[18ch]">{title}</h1>
            {intro && <p className="t-lead measure mt-6">{intro}</p>}
            {children}
          </div>
          {aside && <div>{aside}</div>}
        </div>
      </div>
    </div>
  );
}
