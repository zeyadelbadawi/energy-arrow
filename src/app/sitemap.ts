import type { MetadataRoute } from "next";
import { SITE_URL, href } from "@/lib/i18n";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { company } from "@/content/company";

/** Every public page in both languages, each with its hreflang pair. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/projects",
    ...projects.map((p) => `/projects/${p.slug}`),
    "/quality",
    "/domo",
    "/contact",
    "/privacy",
  ];
  const lastModified = new Date(company.revision);
  return paths.flatMap((path) =>
    (["ar", "en"] as const).map((lang) => ({
      url: SITE_URL + href(lang, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
      alternates: {
        languages: { ar: SITE_URL + href("ar", path), en: SITE_URL + href("en", path), "x-default": SITE_URL + href("ar", path) },
      },
    })),
  );
}
