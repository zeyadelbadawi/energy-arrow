import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Continue } from "@/components/Continue";
import { Gallery } from "@/components/Gallery";
import { getProject, projects, chains } from "@/content/projects";
import { divisions } from "@/content/services";
import { ui } from "@/content/ui";
import { href, locales, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ArrowIcon } from "@/components/Icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Locale; slug: string };
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta({ lang, path: `/projects/${p.slug}`, title: p.name[lang], description: p.summary[lang] });
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = (await params) as { lang: Locale; slug: string };
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const facts = [
    p.client && { k: ui.client[lang], v: p.client[lang] },
    p.endBeneficiary && { k: ui.endBeneficiary[lang], v: p.endBeneficiary[lang] },
    { k: ui.location[lang], v: p.location[lang] },
    { k: ui.region[lang], v: p.region[lang] },
    { k: ui.sector[lang], v: p.sector[lang] },
    { k: ui.status[lang], v: p.status[lang] },
  ].filter(Boolean) as { k: string; v: string }[];

  return (
    <>
      <PageHead
        lang={lang}
        crumbs={[{ label: ui.backToProjects[lang], path: "/projects" }, { label: p.name[lang] }]}
        kicker={p.sector[lang]}
        title={p.name[lang]}
        intro={p.summary[lang]}
        image={p.hero}
        vt={`proj-${p.slug}`}
      />

      <div className="wrap grid gap-14 py-16 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div>
          <h2 className="level level-line mb-6">{ui.scope[lang]}</h2>
          <ul className="scope-list" data-m="dash">
            {p.scope.map((s, k) => (
              <li key={k}>{s[lang]}</li>
            ))}
          </ul>

          {p.slug === "restaurant-chains" && (
            <ul className="mt-12 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {chains.map((c) => (
                <li key={c.name.en} className="border-b border-[var(--color-rule)] pb-3">
                  <span className="block font-medium">{c.name[lang]}</span>
                  <span className="t-small text-[var(--color-muted)]">{c.cities[lang]}</span>
                </li>
              ))}
            </ul>
          )}

          {p.gallery.length > 0 && (
            <Gallery
              items={p.gallery.map((g) => ({ src: g.src, alt: g.alt[lang] }))}
              labels={{
                open: lang === "ar" ? "تكبير الصورة" : "Enlarge photo",
                close: lang === "ar" ? "إغلاق" : "Close",
                prev: lang === "ar" ? "السابقة" : "Previous",
                next: lang === "ar" ? "التالية" : "Next",
                dialog: lang === "ar" ? "صور المشروع" : "Project photographs",
              }}
            />
          )}
        </div>

        <aside className="proj-aside">
          <dl className="fact-sheet">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
            <div>
              <dt>{ui.year[lang]}</dt>
              <dd className="tnum">
                <bdi dir="ltr">{p.year.value}</bdi>
                {p.year.placeholder && <span className="t-small block text-[var(--color-muted)]">{ui.placeholderNote[lang]}</span>}
              </dd>
            </div>
            <div>
              <dt>{ui.divisionsInvolved[lang]}</dt>
              <dd>
                <ul className="grid gap-1">
                  {p.divisions.map((d) => {
                    const div = divisions.find((x) => x.slug === d);
                    return div ? (
                      <li key={d}>
                        <Link href={href(lang, div.path)} className="link">{div.name[lang]}</Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </dd>
            </div>
          </dl>
          <div className="mt-8 grid gap-3">
            <Link href={href(lang, "/contact?subject=project")} className="btn btn-primary">{ui.discussProject[lang]}<span className="btn-i" aria-hidden="true"><ArrowIcon /></span></Link>
            <Link href={href(lang, "/projects")} className="btn btn-outline">{ui.backToProjects[lang]}</Link>
          </div>
        </aside>
      </div>

      <Continue
        lang={lang}
        next={{ path: `/projects/${next.slug}`, title: next.name[lang], body: `${ui.nextProject[lang]}: ${next.location[lang]}` }}
        action={{ path: "/contact?subject=project", label: ui.discussProject[lang] }}
      />
    </>
  );
}
