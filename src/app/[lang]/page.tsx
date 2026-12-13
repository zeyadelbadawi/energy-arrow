import Link from "next/link";
import type { Metadata } from "next";
import { HomeScene } from "@/components/HomeScene";
import { Continue } from "@/components/Continue";
import { Glyph } from "@/components/Glyph";
import { Photo } from "@/components/Photo";
import { SaudiMap } from "@/components/SaudiMap";
import { ArrowIcon, DownloadIcon, PhoneIcon } from "@/components/Icons";
import { company, formatPhone, regions } from "@/content/company";
import { getProject, chains } from "@/content/projects";
import { divisions } from "@/content/services";
import { ui } from "@/content/ui";
import { formatDate, href, type Locale, type T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const method: { t: T; b: T }[] = [
  { t: { ar: "فهم الاحتياج", en: "Understand" }, b: { ar: "متطلبات العميل، وقيود الموقع، والمرافق القائمة، وموافقات الجهات.", en: "Client requirements, site constraints, existing utilities and authority approvals." } },
  { t: { ar: "الدراسة", en: "Engineer" }, b: { ar: "مراجعة التصميم، والمخططات التنفيذية، والحصر، وطرق التنفيذ، والهندسة القيمية.", en: "Design review, shop drawings, BOQ, method statements and value engineering." } },
  { t: { ar: "التخطيط", en: "Plan" }, b: { ar: "البرنامج الزمني، والموارد، والمشتريات، وتقييم مخاطر السلامة، وخطط الفحص.", en: "Programme, resources, procurement, HSE risk assessment and inspection plans." } },
  { t: { ar: "التنفيذ", en: "Execute" }, b: { ar: "تنفيذ منضبط بإشراف يومي، وفحص جودة، وتقارير.", en: "Controlled execution with daily supervision, QC inspection and reporting." } },
  { t: { ar: "التسليم", en: "Handover" }, b: { ar: "الاختبار، والتشغيل، وإعادة السطح، ومخططات ما نُفّذ، والاستلام.", en: "Testing, commissioning, reinstatement, as-built records and client handover." } },
];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({
    lang,
    path: "/",
    title: company.legalName[lang],
    description:
      lang === "ar"
        ? "مقاول سعودي في الرياض ينفّذ شبكات الكهرباء والمياه والصرف الصحي والطرق والأسفلت والمباني التجارية والصناعية، مع مصنع دومو للأثاث."
        : "Riyadh-based Saudi contractor delivering power, water and sewerage networks, roads and asphalt, commercial and industrial buildings, with its own Domo furniture factory.",
  });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const featured = ["al-zulfi-water-sewerage", "nawah-center-dammam", "sultan-food-facility"].map(getProject).filter((p) => !!p);
  const facts: { k: T; v: React.ReactNode }[] = [
    { k: ui.legalName, v: company.legalName[lang] },
    { k: ui.cr, v: <bdi dir="ltr" className="ltr-value">{company.cr}</bdi> },
    { k: ui.vat, v: <bdi dir="ltr" className="ltr-value">{company.vat}</bdi> },
    { k: { ar: "الشكل النظامي", en: "Legal form" }, v: company.legalForm[lang] },
    { k: { ar: "المقر", en: "Head office" }, v: lang === "ar" ? "حي المشاعل، الرياض" : "Al Mishael, Riyadh" },
    { k: { ar: "التأسيس", en: "Incorporated" }, v: formatDate(company.incorporated, lang) },
    { k: { ar: "المدير العام", en: "General Manager" }, v: company.gm[lang] },
    { k: { ar: "الشريك الهندسي", en: "Engineering partner" }, v: company.partner[lang] },
  ];

  return (
    <>
      <HomeScene lang={lang} />

      {/* Company facts band, as a title block */}
      <section id="facts" className="facts" aria-labelledby="facts-h" tabIndex={-1}>
        <div className="wrap section-tight">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="facts-h" className="t-h2 max-w-[22ch]">
              {lang === "ar" ? "شركة سعودية مسجّلة وجاهزة للتأهيل" : "A registered Saudi company, ready to prequalify"}
            </h2>
            <a href={company.profilePdf} download className="btn btn-outline">
              <DownloadIcon />
              {ui.profilePdf[lang]}
            </a>
          </div>
          <dl className="facts-grid mt-10">
            {facts.map((f) => (
              <div key={f.k.en}>
                <dt>{f.k[lang]}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Projects schedule */}
      <section className="wrap section" aria-labelledby="proj-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="level mb-4">{lang === "ar" ? "مشاريع منجزة" : "Delivered projects"}</p>
            <h2 id="proj-h" className="t-h2 max-w-[24ch]">
              {lang === "ar" ? "من شبكات الزلفي إلى نموذج مركز نواة في الدمام" : "From Al Zulfi’s networks to the Nawah Center in Dammam"}
            </h2>
          </div>
          <Link href={href(lang, "/projects")} className="link">
            {lang === "ar" ? "جدول المشاريع الكامل" : "Full project schedule"} <ArrowIcon />
          </Link>
        </div>
        <ol className="home-schedule mt-12">
          {featured.map((p, i) => (
            <li key={p.slug}>
              <Link href={href(lang, `/projects/${p.slug}`)} className="home-schedule-row group">
                <span className="hs-photo">
                  <Photo src={p.hero} alt="" ratio="4 / 3" sizes="(min-width: 768px) 24rem, 100vw" priority={i === 0} />
                </span>
                <span className="hs-name">
                  <span className="t-h3 block">{p.name[lang]}</span>
                  <span className="mt-2 block text-[var(--color-muted)]">{p.summary[lang]}</span>
                </span>
                <dl className="hs-meta">
                  <div><dt>{ui.client[lang]}</dt><dd>{p.client?.[lang] ?? "—"}</dd></div>
                  {p.endBeneficiary && <div><dt>{ui.endBeneficiary[lang]}</dt><dd>{p.endBeneficiary[lang]}</dd></div>}
                  <div><dt>{ui.location[lang]}</dt><dd>{p.location[lang]}</dd></div>
                  <div><dt>{ui.sector[lang]}</dt><dd>{p.sector[lang]}</dd></div>
                </dl>
              </Link>
            </li>
          ))}
        </ol>
        <Link href={href(lang, "/projects/restaurant-chains")} className="chains-band group">
          <span className="t-h3">{lang === "ar" ? "عشر سلاسل مطاعم، جاهزة للتشغيل في 16 مدينة" : "Ten restaurant chains, ready to operate in 16 cities"}</span>
          <span className="chains-names">{chains.map((c) => c.name[lang]).join(lang === "ar" ? "، " : ", ")}</span>
          <span className="link">{ui.viewProject[lang]} <ArrowIcon /></span>
        </Link>
      </section>

      {/* How we deliver: a real sequence on the datum line */}
      <section className="bg-[var(--color-wash)]" aria-labelledby="method-h">
        <div className="wrap section">
          <p className="level mb-4">{lang === "ar" ? "منهجية التنفيذ" : "Delivery method"}</p>
          <h2 id="method-h" className="t-h2 max-w-[22ch]">
            {lang === "ar" ? "مسار واحد منسّق، من الفهم إلى التسليم" : "One coordinated path, from understanding to handover"}
          </h2>
          <ol className="datum-steps mt-14">
            {method.map((m, i) => (
              <li key={m.t.en}>
                <span className="ds-n tnum">{String(i + 1).padStart(2, "0")}</span>
                <span className="ds-t">{m.t[lang]}</span>
                <span className="ds-b">{m.b[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Divisions index */}
      <section className="wrap section" aria-labelledby="div-h">
        <p className="level mb-4">{lang === "ar" ? "الأقسام" : "Divisions"}</p>
        <h2 id="div-h" className="t-h2 max-w-[20ch]">{lang === "ar" ? "ستة أقسام، ومقاول واحد مسؤول" : "Six divisions, one accountable contractor"}</h2>
        <ol className="div-index mt-12">
          {divisions.map((d) => (
            <li key={d.slug}>
              <Link href={href(lang, d.path)} className="div-row group">
                <Glyph kind={d.glyph} className="size-12 shrink-0" />
                <span className="div-name">{d.name[lang]}</span>
                <span className="div-intro">{d.intro[lang]}</span>
                <ArrowIcon className="arrow-i size-5 shrink-0 text-[var(--color-deep)]" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Map */}
      <section className="map-band" aria-labelledby="map-h">
        <div className="wrap section grid items-center gap-14 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="level mb-4">{lang === "ar" ? "التواجد الجغرافي" : "Where we work"}</p>
            <h2 id="map-h" className="t-h2">
              {lang === "ar" ? "مقرنا الرياض، ومشاريعنا في 16 مدينة و5 مناطق" : "Based in Riyadh, delivering in 16 cities across 5 regions"}
            </h2>
            <dl className="mt-10 grid gap-5">
              {regions.map((r) => (
                <div key={r.name.en} className="grid gap-1 border-b border-[var(--color-rule)] pb-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-medium">{r.name[lang]}</dt>
                  <dd className="text-[var(--color-muted)]">{r.cities.map((c) => c[lang]).join(lang === "ar" ? "، " : ", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <SaudiMap lang={lang} />
        </div>
      </section>

      {/* Contact block */}
      <section className="wrap section" aria-labelledby="contact-h">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <h2 id="contact-h" className="t-h2 max-w-[18ch]">{lang === "ar" ? "لنبنِ الخطوة القادمة معًا" : "Let’s build what’s next"}</h2>
            <p className="t-lead mt-5 max-w-[48ch]">
              {lang === "ar"
                ? "أرسل لنا مناقصة أو طلب تأهيل أو تفاصيل مشروع، ويصل طلبك مباشرة إلى الفريق المختص."
                : "Send us a tender, a prequalification request or project details, and it goes straight to the right team."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "/contact?subject=project")} className="btn btn-primary">{ui.discussProject[lang]}</Link>
              <Link href={href(lang, "/contact?subject=prequalification")} className="btn btn-outline">{ui.requestPrequal[lang]}</Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {company.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p}`} className="contact-line text-[1.15rem]">
                  <PhoneIcon className="size-5" />
                  <bdi dir="ltr" className="ltr-value">{formatPhone(p)}</bdi>
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href={`mailto:${company.emails.info}`} className="link">
                <bdi dir="ltr">{company.emails.info}</bdi>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <Continue
        lang={lang}
        next={{
          path: "/about",
          title: lang === "ar" ? "تعرّف على سهم الطاقة" : "Get to know Energy Arrow",
          body: lang === "ar" ? "من نحن، وكيف ننظّم أعمالنا، ومن يقودها." : "Who we are, how we are organised and who leads us.",
        }}
      />
    </>
  );
}
