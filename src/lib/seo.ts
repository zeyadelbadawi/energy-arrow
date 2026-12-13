import type { Metadata } from "next";
import { company } from "@/content/company";
import { SITE_URL, href, type Locale } from "./i18n";

/** Per-page metadata with canonical and hreflang pairs from one source. */
export function pageMeta({
  lang,
  path,
  title,
  description,
  image,
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const canonical = href(lang, path);
  // Default share card per language (rendered with the site font; see public/og/).
  const img = image ?? `/og/${lang}.png`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ar: href("ar", path),
        en: href("en", path),
        "x-default": href("ar", path),
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: company.shortName[lang],
      title,
      description,
      locale: lang === "ar" ? "ar_SA" : "en_US",
      alternateLocale: lang === "ar" ? ["en_US"] : ["ar_SA"],
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

export const metadataBase = new URL(SITE_URL);
