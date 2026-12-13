export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const SITE_URL = "https://energy-arrow.com";

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

/** Bilingual string. Arabic is written first, English is not a literal translation. */
export type T = { ar: string; en: string };

export function t(v: T, lang: Locale): string {
  return v[lang];
}

/**
 * Public URL for a path in a locale. Arabic lives at the root (`/about`),
 * English under `/en` (`/en/about`). `path` is always given without a locale.
 */
export function href(lang: Locale, path = "/"): string {
  const p = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (lang === "ar") return p || "/";
  return `/en${p}`;
}

/** Strip the locale prefix from a pathname as seen in the browser. */
export function stripLocale(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname || "/";
}

export function dir(lang: Locale): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

export function otherLocale(lang: Locale): Locale {
  return lang === "ar" ? "en" : "ar";
}

/** Gregorian calendar with Western digits in both languages, as on the documents. */
export function formatDate(iso: string, lang: Locale): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-nu-latn-ca-gregory" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}
