import { ViewTransition } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Continue } from "@/components/Continue";
import { Photo } from "@/components/Photo";
import { ArrowIcon } from "@/components/Icons";
import { getProject } from "@/content/projects";
import { ui } from "@/content/ui";
import { href, type Locale, type T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const c = {
  name: { ar: "دومو للأثاث والأخشاب", en: "Domo Furniture & Wood" },
  tagline: { ar: "تصميم، تصنيع، إبداع. لأن تفاصيل المساحة تستحق الأفضل.", en: "Design, manufacture, craft. Because every detail of a space deserves the best." },
  intro: {
    ar: "دومو ذراع التصنيع في سهم الطاقة للمقاولات العامة. يصمّم ويصنّع ويركّب الأثاث والأعمال الخشبية والتجهيزات الداخلية للمشاريع الفندقية والسكنية والتجارية، فيحصل العميل على مصدر واحد مسؤول من التجهيز حتى آخر قطعة.",
    en: "Domo is Energy Arrow’s manufacturing arm. It designs, makes and installs furniture, woodwork and interior packages for hospitality, residential and commercial projects, giving clients one accountable source from fit-out to the final piece.",
  },
  vision: { ar: "أن نكون شريكًا موثوقًا في تأثيث وتجهيز المساحات الفندقية والسكنية، بمنتجات تجمع الجودة والتصميم والاعتمادية.", en: "To be a trusted partner in furnishing hospitality and residential spaces, with products that combine quality, design and reliability." },
  mission: { ar: "تقديم حلول متكاملة في الأثاث والأعمال الخشبية والتشطيبات الداخلية وفق معايير عالية من الجودة والدقة، مع الالتزام باحتياجات العميل ومتطلبات المشروع.", en: "To provide integrated furniture, woodwork and interior finishing to high standards of quality and precision, true to each client’s needs and project requirements." },
};

/** The three stages named in the intro: Domo designs, makes and installs. */
const stages: T[] = [
  { ar: "تصميم", en: "Design" },
  { ar: "تصنيع", en: "Manufacture" },
  { ar: "تركيب", en: "Install" },
];

const lines: { t: T; b: T }[] = [
  { t: { ar: "غرف فندقية", en: "Hotel rooms" }, b: { ar: "أثاث الغرف والأجنحة والتكسيات حسب معايير المشغّل.", en: "Room and suite furniture and panelling to operator standards." } },
  { t: { ar: "غرف منزلية", en: "Residential rooms" }, b: { ar: "غرف نوم ومعيشة تُصنع على مقاس المساحة.", en: "Bedrooms and living rooms made to fit the space." } },
  { t: { ar: "أبواب خشبية", en: "Wooden doors" }, b: { ar: "أبواب داخلية ورئيسية بإطاراتها وتشطيبها.", en: "Interior and entrance doors with frames and finish." } },
  { t: { ar: "ديكورات خشبية", en: "Decorative woodwork" }, b: { ar: "تكسيات جدران وفواصل وأسقف خشبية.", en: "Wall panelling, screens and timber ceilings." } },
  { t: { ar: "مطابخ", en: "Kitchens" }, b: { ar: "تصميم وتصنيع وتركيب المطابخ.", en: "Kitchen design, manufacture and installation." } },
  { t: { ar: "مجالس وستائر", en: "Majlis seating & curtains" }, b: { ar: "جلسات المجالس والستائر بالمقاسات المطلوبة.", en: "Majlis seating and curtains made to measure." } },
  { t: { ar: "موكيت وباركيه", en: "Carpet & parquet" }, b: { ar: "توريد وتركيب الأرضيات.", en: "Flooring supply and installation." } },
];

const values: { t: T; b: T }[] = [
  { t: { ar: "الجودة", en: "Quality" }, b: { ar: "نختار الخامات المناسبة وننفّذ المنتجات وفق معايير دقيقة.", en: "We choose the right materials and make every product to exact standards." } },
  { t: { ar: "الدقة", en: "Precision" }, b: { ar: "نهتم بالتفاصيل في كل مرحلة، من التصميم حتى التركيب النهائي.", en: "Attention to detail at every stage, from design to final installation." } },
  { t: { ar: "الالتزام", en: "Commitment" }, b: { ar: "نلتزم بمواصفات المشروع ومتطلبات العميل والجداول المتفق عليها.", en: "We keep to the specification, the client’s requirements and the agreed programme." } },
  { t: { ar: "الإبداع", en: "Innovation" }, b: { ar: "نطوّر حلولًا عملية وجمالية تناسب طبيعة كل مساحة.", en: "Practical, beautiful solutions suited to each space." } },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/domo">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/domo", title: c.name[lang], description: c.intro[lang] });
}

export default async function DomoPage({ params }: PageProps<"/[lang]/domo">) {
  const lang = (await params).lang as Locale;
  const work = ["taif-hotel", "villa-mohamadya", "restaurant-chains"].map(getProject).filter((p) => !!p);
  return (
    <div className="domo">
      <section className="on-dark domo-hero">
        <div className="wrap pt-8 pb-16 md:pb-24">
          <Breadcrumbs lang={lang} items={[{ label: c.name[lang] }]} />
          <div className="mt-10 grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className="domo-kicker">{lang === "ar" ? "القسم السادس، مصنعنا الخاص" : "Our sixth division, our own factory"}</p>
              <h1 className="t-display mt-4 max-w-[14ch]">{c.name[lang]}</h1>
              <p className="t-lead mt-6 max-w-[46ch] !text-[var(--color-ice)]">{c.tagline[lang]}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href={href(lang, "/contact?subject=domo")} className="btn btn-primary domo-btn">{lang === "ar" ? "اطلب عرض سعر من دومو" : "Request a Domo quotation"}<span className="btn-i" aria-hidden="true"><ArrowIcon /></span></Link>
                <a href="#work" className="btn btn-outline">{lang === "ar" ? "شاهد أعمال دومو" : "See Domo’s work"}</a>
              </div>
              <ol className="domo-stages assemble-load mt-12" aria-label={lang === "ar" ? "مراحل العمل في دومو" : "How Domo works"}>
                {stages.map((st, i) => (
                  <li key={st.en} style={{ "--i": i } as React.CSSProperties}>
                    <span className="ds-i tnum" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {st[lang]}
                  </li>
                ))}
              </ol>
            </div>
            {/* Timber slats open over the photo once, on first paint (CSS only). */}
            <div className="relative">
              <Photo src="/images/site/hero-domo-portrait.jpg" alt={lang === "ar" ? "جناح فندقي بتكسية من خشب الجوز ومشربية خشبية" : "Hotel suite with walnut panelling and a timber mashrabiya screen"} ratio="1 / 1" priority sizes="(min-width: 768px) 40vw, 100vw" />
              <span className="slats slats-load" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} />)}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div className="relative" data-m="slats">
            <Photo
              src="/images/site/hero-villa-alt.jpg"
              alt={lang === "ar" ? "غرفة طعام بتكسية جدران من شرائح الجوز وطاولة وخزائن خشبية" : "Dining room with walnut slat panelling, a timber table and sideboards"}
              ratio="4 / 5"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <span className="slats" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} />)}</span>
          </div>
          <div>
            <p className="t-lead">{c.intro[lang]}</p>
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <dt className="t-label mb-2">{lang === "ar" ? "الرؤية" : "Vision"}</dt>
                <dd>{c.vision[lang]}</dd>
              </div>
              <div>
                <dt className="t-label mb-2">{lang === "ar" ? "الرسالة" : "Mission"}</dt>
                <dd>{c.mission[lang]}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-wash)]" aria-labelledby="lines-h">
        <div className="wrap section-tight">
          <h2 id="lines-h" className="level level-line mb-10">{lang === "ar" ? "خطوط الإنتاج والخدمات" : "Product and service lines"}</h2>
          <ul className="domo-lines grid gap-px border border-[var(--color-rule)] bg-[var(--color-rule)] sm:grid-cols-2 lg:grid-cols-4">
            {lines.map((l) => (
              <li key={l.t.en} className="bg-white p-6">
                <h3 className="font-medium">{l.t[lang]}</h3>
                <p className="t-small mt-2 text-[var(--color-muted)]">{l.b[lang]}</p>
              </li>
            ))}
            <li className="domo-cell p-6">
              <Link href={href(lang, "/contact?subject=domo")} className="link">
                {lang === "ar" ? "ناقش طلبك مع دومو" : "Discuss your order with Domo"} <ArrowIcon />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="work" className="wrap section" aria-labelledby="work-h">
        <h2 id="work-h" className="t-h2 mb-12">{lang === "ar" ? "من أعمال دومو" : "Work by Domo"}</h2>
        <ul className="domo-work" data-m="cols">
          {work.map((p) => (
            <li key={p.slug}>
              <Link href={href(lang, `/projects/${p.slug}`)} className="proj-card group">
                <ViewTransition name={`proj-${p.slug}`} share="morph" default="none">
                  <Photo src={p.hero} alt="" ratio="4 / 5" sizes="(min-width: 768px) 30vw, 100vw" />
                </ViewTransition>
                <span className="t-h3 mt-5 block">{p.name[lang]}</span>
                <span className="mt-1 block text-[var(--color-muted)]">{p.location[lang]}</span>
                <span className="link mt-3">{ui.viewProject[lang]} <ArrowIcon /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-tight pt-0" aria-labelledby="values-h">
        <h2 id="values-h" className="level level-line mb-10">{lang === "ar" ? "قيم دومو" : "Domo’s values"}</h2>
        <ul className="grid gap-10 md:grid-cols-4">
          {values.map((v) => (
            <li key={v.t.en} className="rule-top rule-brass">
              <h3 className="t-h3">{v.t[lang]}</h3>
              <p className="mt-3 text-[var(--color-muted)]">{v.b[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <Continue
        lang={lang}
        next={{
          path: "/services",
          title: lang === "ar" ? "عُد إلى أقسام سهم الطاقة" : "Back to Energy Arrow’s divisions",
          body: lang === "ar" ? "دومو جزء من مقاول واحد يغطي الكهرباء والمياه والطرق والمباني." : "Domo is part of one contractor covering power, water, roads and buildings.",
        }}
        action={{ path: "/contact?subject=domo", label: lang === "ar" ? "اطلب عرض سعر من دومو" : "Request a Domo quotation" }}
      />
    </div>
  );
}
