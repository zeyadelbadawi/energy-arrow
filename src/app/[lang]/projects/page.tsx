import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Continue } from "@/components/Continue";
import { Photo } from "@/components/Photo";
import { ArrowIcon } from "@/components/Icons";
import { projects, chains } from "@/content/projects";
import { divisions } from "@/content/services";
import { ui } from "@/content/ui";
import { href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const copy = {
  kicker: { ar: "مشاريعنا", en: "Projects" },
  title: { ar: "أعمال منجزة في البنية التحتية والصناعة والضيافة", en: "Delivered work in infrastructure, industry and hospitality" },
  intro: {
    ar: "جدول بالمشاريع الرئيسية كما في ملفنا التعريفي: العميل والموقع والقطاع ونطاق العمل. كل مشروع له صفحة بالتفاصيل والصور.",
    en: "A schedule of our key projects as listed in our company profile: client, location, sector and scope. Each project has its own page with details and photographs.",
  },
  schedule: { ar: "جدول المشاريع", en: "Project schedule" },
  project: { ar: "المشروع", en: "Project" },
  chainsH: { ar: "سلاسل المطاعم التي جهّزنا فروعها", en: "Restaurant chains we have fitted out" },
  chain: { ar: "السلسلة", en: "Chain" },
  cities: { ar: "مدن الفروع", en: "Branch cities" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/projects", title: copy.kicker[lang], description: copy.intro[lang] });
}

/** Name for a horizontally scrollable table wrapper, distinct from its section's heading. */
const scrollLabel = (title: string, lang: Locale) => `${title}${lang === "ar" ? " — جدول قابل للتمرير" : " — scrollable table"}`;

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const lang = (await params).lang as Locale;
  const divName = (slug: string) => divisions.find((d) => d.slug === slug)?.name[lang] ?? slug;
  return (
    <>
      <PageHead lang={lang} crumbs={[{ label: copy.kicker[lang] }]} kicker={copy.kicker[lang]} title={copy.title[lang]} intro={copy.intro[lang]} image="/images/site/hero-zulfi.jpg" />

      <section className="wrap section-tight" aria-labelledby="schedule-h">
        <h2 id="schedule-h" className="level level-line mb-8">{copy.schedule[lang]}</h2>
        <div className="overflow-x-auto" role="region" aria-label={scrollLabel(copy.schedule[lang], lang)} tabIndex={0}>
          <table className="schedule min-w-[44rem]">
            <thead>
              <tr>
                <th scope="col">{copy.project[lang]}</th>
                <th scope="col">{ui.location[lang]}</th>
                <th scope="col">{ui.sector[lang]}</th>
                <th scope="col">{ui.client[lang]}</th>
                <th scope="col">{ui.year[lang]}</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <Link href={href(lang, `/projects/${p.slug}`)} className="link">
                      {p.name[lang]}
                    </Link>
                  </td>
                  <td>{p.location[lang]}</td>
                  <td>{p.sector[lang]}</td>
                  <td>{p.client?.[lang] ?? "—"}</td>
                  <td className="tnum">
                    <bdi dir="ltr">{p.year.value}</bdi>
                    {p.year.placeholder && <span className="placeholder-flag" title={ui.placeholderNote[lang]}>*</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="t-small mt-4 text-[var(--color-muted)]">* {ui.placeholderNote[lang]}</p>
      </section>

      <section className="wrap section-tight pt-0">
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={href(lang, `/projects/${p.slug}`)} className="proj-card group">
                <Photo src={p.hero} alt="" ratio="4 / 3" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
                <span className="mt-5 flex flex-wrap gap-2">
                  {p.divisions.slice(0, 2).map((d) => (
                    <span key={d} className="tag">{divName(d)}</span>
                  ))}
                </span>
                <span className="t-h3 mt-3 block">{p.name[lang]}</span>
                <span className="mt-1 block text-[var(--color-muted)]">
                  {p.location[lang]}{lang === "ar" ? "، " : ", "}{p.region[lang]}
                </span>
                <span className="link mt-3">{ui.viewProject[lang]} <ArrowIcon /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[var(--color-wash)]" aria-labelledby="chains-h">
        <div className="wrap section-tight">
          <h2 id="chains-h" className="t-h2 max-w-[24ch]">{copy.chainsH[lang]}</h2>
          <div className="mt-10 overflow-x-auto" role="region" aria-label={scrollLabel(copy.chainsH[lang], lang)} tabIndex={0}>
            <table className="schedule min-w-[36rem]">
              <thead>
                <tr>
                  <th scope="col">{copy.chain[lang]}</th>
                  <th scope="col">{copy.cities[lang]}</th>
                  <th scope="col">{ui.scope[lang]}</th>
                </tr>
              </thead>
              <tbody>
                {chains.map((c) => (
                  <tr key={c.name.en}>
                    <td className="font-medium">{c.name[lang]}</td>
                    <td>{c.cities[lang]}</td>
                    <td className="text-[var(--color-muted)]">{lang === "ar" ? "تجهيز، أعمال خشبية، تشطيب داخلي، واجهة" : "Fit-out, woodwork, interiors, façade"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Continue
        lang={lang}
        next={{
          path: "/quality",
          title: lang === "ar" ? "كيف نضبط الجودة والسلامة" : "How we control quality and safety",
          body: lang === "ar" ? "دورة الجودة، وركائز السلامة، والحوكمة، والتراخيص." : "Our quality cycle, safety pillars, governance and licences.",
        }}
      />
    </>
  );
}
