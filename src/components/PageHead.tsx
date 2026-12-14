import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import type { Locale } from "@/lib/i18n";

/**
 * Inner-page header: a dark band with breadcrumbs, a level mark, the H1 and an intro line.
 * With `image`, a cover photograph fills the far side of the band and fades into the navy
 * under the text, so the title always sits on a solid colour.
 */
export function PageHead({
  lang,
  crumbs,
  kicker,
  title,
  intro,
  aside,
  image,
  children,
}: {
  lang: Locale;
  crumbs: Crumb[];
  kicker?: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`page-head on-dark${image ? " has-media" : ""}`} data-anim="head">
      {image && (
        <div className="ph-media" aria-hidden="true">
          <Image src={image} alt="" fill priority sizes="(min-width: 64rem) 60vw, 100vw" quality={80} />
        </div>
      )}
      <div className="ph-grid" aria-hidden="true" />
      <div className={`wrap relative flex flex-col pt-8 pb-14 md:pt-10 md:pb-24${image ? " lg:min-h-[min(40rem,78vh)]" : ""}`}>
        <Breadcrumbs lang={lang} items={crumbs} />
        <div
          className={`mt-14 grid gap-10 md:mt-24 md:items-end ${
            image ? "lg:mt-auto lg:pt-24 lg:grid-cols-[minmax(0,48%)_1fr]" : "md:grid-cols-[1.5fr_1fr]"
          }`}
        >
          <div>
            {kicker && <p className="level mb-5" data-anim="item">{kicker}</p>}
            <h1 className="t-display max-w-[18ch]" data-anim="title">{title}</h1>
            {intro && <p className="t-lead measure mt-6" data-anim="item">{intro}</p>}
            {children}
          </div>
          {aside && <div data-anim="item">{aside}</div>}
        </div>
      </div>
    </div>
  );
}
