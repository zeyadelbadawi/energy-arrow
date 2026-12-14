import { ViewTransition } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Continue } from "@/components/Continue";
import { ArrowIcon } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { services, domoDivision } from "@/content/services";
import { href, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const copy = {
  title: { ar: "ستة أقسام، ومقاول واحد مسؤول", en: "Six divisions. One accountable contractor." },
  intro: {
    ar: "الكهرباء والمياه والطرق والمباني والمنشآت الصناعية والأثاث، تحت إدارة واحدة. واجهات أقل بين المقاولين، وتنسيق أسرع، ومسؤولية واضحة من أول مخطط حتى التسليم.",
    en: "Power, water, roads, buildings, industrial facilities and furniture under one management. Fewer contractor interfaces, faster coordination and clear accountability from the first drawing to handover.",
  },
  kicker: { ar: "خدماتنا", en: "Services" },
  explore: { ar: "تفاصيل القسم", en: "Division details" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/services", title: copy.kicker[lang], description: copy.intro[lang] });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const lang = (await params).lang as Locale;
  const rows = [...services, { ...domoDivision, hero: "/images/site/hero-villa-alt.jpg", lead: domoDivision.intro }];
  return (
    <>
      <PageHead lang={lang} crumbs={[{ label: copy.kicker[lang] }]} kicker={copy.kicker[lang]} title={copy.title[lang]} intro={copy.intro[lang]} image="/images/site/hero-roads.jpg" />
      <section className="wrap section-tight">
        <ol className="division-index">
          {rows.map((s, i) => (
            <li key={s.slug}>
              <Link href={href(lang, s.path)} className="division-row group">
                <span className="division-n tnum" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="division-text">
                  <span className="t-h3 block">{s.name[lang]}</span>
                  <span className="mt-2 block text-[var(--color-muted)]">{s.intro[lang]}</span>
                  <span className="link mt-4">
                    {copy.explore[lang]} <ArrowIcon />
                  </span>
                </span>
                <span className="division-photo" data-m="wipe">
                  <ViewTransition name={`svc-${s.slug}`} share="morph" default="none">
                    <Photo src={s.hero} alt="" ratio="16 / 10" sizes="(min-width: 768px) 22rem, 100vw" />
                  </ViewTransition>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <Continue
        lang={lang}
        next={{
          path: "/projects",
          title: lang === "ar" ? "شاهد ما أنجزناه" : "See the work we have delivered",
          body: lang === "ar" ? "مشاريع البنية التحتية والصناعة والضيافة، بالعميل والموقع ونطاق العمل." : "Infrastructure, industrial and hospitality projects, with client, location and scope.",
        }}
      />
    </>
  );
}
