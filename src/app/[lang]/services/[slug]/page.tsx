import { ViewTransition } from "react";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Continue } from "@/components/Continue";
import { LevelStaff } from "@/components/LevelStaff";
import { Photo } from "@/components/Photo";
import { ArrowIcon } from "@/components/Icons";
import { getService, services, divisions } from "@/content/services";
import { getProject } from "@/content/projects";
import { ui } from "@/content/ui";
import { href, locales, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

/** One photograph per method step: public/images/site/step-<division>-<n>.jpg */
const stepPhoto = (slug: string, i: number) => `/images/site/step-${slug}-${i + 1}.jpg`;
/** Pictures show only when every step of the division has one (checked at build time). */
const hasStepPhotos = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => stepPhoto(slug, i)).every((src) => existsSync(join(process.cwd(), "public", src)));

export function generateStaticParams() {
  return locales.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Locale; slug: string };
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ lang, path: s.path, title: s.name[lang], description: s.intro[lang] });
}

const L = {
  services: { ar: "خدماتنا", en: "Services" },
  scope: { ar: "النطاق", en: "Scope" },
  standards: { ar: "المواصفات", en: "Standards" },
  method: { ar: "طريقة التنفيذ", en: "Method" },
  testing: { ar: "الاختبار وضبط الجودة", en: "Testing & QC" },
  projects: { ar: "المشاريع", en: "Projects" },
  discuss: { ar: "ناقش مشروعًا", en: "Discuss a project" },
  glossary: { ar: "مصطلحات في هذه الصفحة", en: "Terms on this page" },
  aboveDatum: { ar: "±0.00 المنجز فوق الخط، والطريقة تحته", en: "±0.00 finished work above, method below" },
  noProjects: {
    ar: "لم ننشر بعد دراسة حالة لهذا القسم. نرسل لكم بيان القدرات وسجل الأعمال عند الطلب.",
    en: "We have not yet published a case study for this division. We will send our capability statement and work record on request.",
  },
};

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = (await params) as { lang: Locale; slug: string };
  const s = getService(slug);
  if (!s) notFound();

  const idx = divisions.findIndex((d) => d.slug === s.slug);
  const prev = divisions[(idx - 1 + divisions.length) % divisions.length];
  const next = divisions[(idx + 1) % divisions.length];
  const staff = [
    { id: "scope", label: L.scope[lang] },
    { id: "standards", label: L.standards[lang] },
    ...(s.method ? [{ id: "method", label: L.method[lang] }] : []),
    { id: "testing", label: L.testing[lang] },
    { id: "projects", label: L.projects[lang] },
  ];
  const related = s.projects.map(getProject).filter((p) => !!p);
  const subject = `subject=project&division=${s.slug}`;
  const photos = !!s.method && hasStepPhotos(s.slug, s.method.length);

  return (
    <>
      <PageHead
        lang={lang}
        crumbs={[{ label: L.services[lang], path: "/services" }, { label: s.name[lang] }]}
        kicker={L.services[lang]}
        title={s.name[lang]}
        intro={s.intro[lang]}
        image={s.hero}
        vt={`svc-${s.slug}`}
      />

      {/* Above the datum: the finished work */}
      <section className="wrap pt-12 md:pt-16" aria-label={lang === "ar" ? "صور من الموقع" : "Site photographs"}>
        <div className="site-strip">
          {/* Three frames drifting at their own speeds (desktop only). */}
          {s.gallery.slice(0, 3).map((g, i) => (
            <div key={g.src} className={i === 2 ? "max-md:hidden" : undefined} data-m="depth" data-speed={[10, 18, 6][i]}>
              <Photo
                src={g.src}
                alt={g.alt[lang]}
                ratio="4 / 3"
                className={i === 0 ? "bolt-crop" : ""}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            </div>
          ))}
        </div>
        <p className="t-lead measure mt-10">{s.lead[lang]}</p>
      </section>

      <div className="wrap mt-14">
        <p className="datum" aria-hidden="true">
          <span className="datum-mark tnum">{L.aboveDatum[lang]}</span>
        </p>
      </div>

      {/* Below the datum: the method */}
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_15rem] lg:gap-20">
        <div className="grid gap-20">
          <section id="scope" aria-labelledby="scope-h">
            <h2 id="scope-h" className="level level-line mb-6">{L.scope[lang]}</h2>
            <ul className="scope-list" data-m="dash">
              {s.scope.map((x, i) => (
                <li key={i}>{x[lang]}</li>
              ))}
            </ul>
          </section>

          <section id="standards" aria-labelledby="standards-h">
            <h2 id="standards-h" className="level level-line mb-6">{L.standards[lang]}</h2>
            <ul className="scope-list" data-m="dash">
              {s.standards.map((x, i) => (
                <li key={i}>{x[lang]}</li>
              ))}
            </ul>
            {s.glossary && (
              <aside className="glossary mt-10" aria-label={L.glossary[lang]}>
                <p className="t-label mb-3">{L.glossary[lang]}</p>
                <dl>
                  {s.glossary.map((g, i) => (
                    <div key={i}>
                      <dt>{g.term[lang]}</dt>
                      <dd>{g.meaning[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            )}
          </section>

          {s.method && (
            <section id="method" className="svc-method" data-m="method" aria-labelledby="method-h">
              <h2 id="method-h" className="level level-line mb-8">{L.method[lang]}</h2>
              <div className={photos ? "sm-wrap" : undefined}>
                <ol className="sm-steps" data-steps>
                  {s.method.map((m, i) => (
                    <li key={i} data-step>
                      <span className="method-n tnum">{String(i + 1).padStart(2, "0")}</span>
                      <span className="method-t">{m.title[lang]}</span>
                      <span className="method-b">{m.body[lang]}</span>
                      {photos && (
                        <span className="sm-ph">
                          <Image src={stepPhoto(s.slug, i)} alt="" fill quality={72} sizes="90vw" />
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
                {/* Desktop: each step's photo slides up over the last one as the step is reached. */}
                {photos && (
                <div className="sm-photos" data-step-media aria-hidden="true">
                  {s.method.map((m, i) => (
                    <span key={i} className="sm-pic">
                      <Image src={stepPhoto(s.slug, i)} alt="" fill quality={76} sizes="30rem" />
                    </span>
                  ))}
                </div>
                )}
              </div>
            </section>
          )}

          <section id="testing" aria-labelledby="testing-h">
            <h2 id="testing-h" className="level level-line mb-6">{L.testing[lang]}</h2>
            <ul className="scope-list tick-list" data-m="tick">
              {s.testing.map((x, i) => (
                <li key={i}>
                  <svg className="tk" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10.5l4 4 8-9" pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                  {x[lang]}
                </li>
              ))}
            </ul>
          </section>

          <section id="projects" aria-labelledby="projects-h">
            <h2 id="projects-h" className="level level-line mb-6">{L.projects[lang]}</h2>
            {related.length ? (
              <ul className="grid gap-6 sm:grid-cols-2">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={href(lang, `/projects/${p.slug}`)} className="proj-card group">
                      <ViewTransition name={`proj-${p.slug}`} share="morph" default="none">
                  <Photo src={p.hero} alt="" ratio="16 / 10" sizes="(min-width: 640px) 40vw, 100vw" />
                </ViewTransition>
                      <span className="mt-4 block t-h3">{p.name[lang]}</span>
                      <span className="mt-1 block text-[var(--color-muted)]">{p.location[lang]}</span>
                      <span className="link mt-3">{ui.viewProject[lang]} <ArrowIcon /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="honest-note">
                <p>{L.noProjects[lang]}</p>
                <Link href={href(lang, `/contact?subject=prequalification&division=${s.slug}`)} className="btn btn-outline mt-5">
                  {ui.requestCapability[lang]}
                </Link>
              </div>
            )}
          </section>

          <nav className="prevnext" aria-label={lang === "ar" ? "القسم السابق والتالي" : "Previous and next division"}>
            <Link href={href(lang, prev.path)} rel="prev">
              <span className="t-label">{ui.previousDivision[lang]}</span>
              <span className="block font-medium">{prev.name[lang]}</span>
            </Link>
            <Link href={href(lang, next.path)} rel="next" className="text-end">
              <span className="t-label">{ui.nextDivision[lang]}</span>
              <span className="block font-medium">{next.name[lang]}</span>
            </Link>
          </nav>
        </div>

        <aside className="hidden lg:block">
          {/* One sticky block, so the button travels with the side nav instead of scrolling over it. */}
          <div className="aside-stick">
            <LevelStaff lang={lang} items={staff} />
            <Link href={href(lang, `/contact?${subject}`)} className="btn btn-primary mt-8 w-full">
              {L.discuss[lang]}
              <span className="btn-i" aria-hidden="true"><ArrowIcon /></span>
            </Link>
          </div>
        </aside>
      </div>

      <Continue
        lang={lang}
        next={{ path: next.path, title: next.name[lang], body: next.intro[lang] }}
        action={{ path: `/contact?${subject}`, label: ui.discussProject[lang] }}
      />
    </>
  );
}
