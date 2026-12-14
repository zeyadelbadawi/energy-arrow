import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { LevelStaff } from "@/components/LevelStaff";
import { company } from "@/content/company";
import { formatDate, type Locale, type T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const c = {
  kicker: { ar: "الخصوصية", en: "Privacy" },
  title: { ar: "إشعار الخصوصية", en: "Privacy notice" },
  intro: {
    ar: "كيف نتعامل مع البيانات الشخصية التي ترسلها عبر هذا الموقع، وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.",
    en: "How we handle the personal data you send through this website, in line with the Saudi Personal Data Protection Law (PDPL).",
  },
};

const sections: { h: T; b: T }[] = [
  {
    h: { ar: "من نحن", en: "Who we are" },
    b: {
      ar: `${company.legalName.ar}، سجل تجاري ${company.cr}، ${company.address.ar}. نحن الجهة المسؤولة عن البيانات التي تُرسل عبر هذا الموقع.`,
      en: `${company.legalName.en}, CR ${company.cr}, ${company.address.en}. We are responsible for the data sent through this website.`,
    },
  },
  {
    h: { ar: "ما نجمعه", en: "What we collect" },
    b: {
      ar: "عند استخدام نموذج التواصل: الاسم، والجهة (اختياري)، ورقم الجوال، والبريد الإلكتروني، وموضوع الطلب ونصّه. لا نستخدم ملفات تعريف الارتباط للتتبع أو الإعلانات، ولا نضع أدوات تحليل من أطراف خارجية.",
      en: "When you use the contact form: your name, organisation (optional), mobile number, email, and the topic and text of your enquiry. We do not use cookies for tracking or advertising and run no third-party analytics.",
    },
  },
  {
    h: { ar: "لماذا نجمعه", en: "Why we collect it" },
    b: { ar: "للرد على طلبك فقط، بناءً على طلبك أنت.", en: "Only to answer your enquiry, at your request." },
  },
  {
    h: { ar: "كيف نحفظه", en: "How we keep it" },
    b: {
      ar: "لا نخزّن الطلبات في قاعدة بيانات على الموقع. يُرسل الطلب إلى بريد الشركة عبر مزوّد بريد إلكتروني، ويبقى في صندوق البريد للمدة اللازمة لمتابعته.",
      en: "Enquiries are not stored in a database on the website. Each enquiry is sent to the company mailbox through an email provider and kept there only as long as needed to follow it up.",
    },
  },
  {
    h: { ar: "مع من نشاركه", en: "Who we share it with" },
    b: {
      ar: "لا نبيع بياناتك ولا نشاركها، إلا مع مزوّد خدمة البريد الذي يوصل الطلب إلينا، أو إذا طلبتها جهة نظامية مختصة.",
      en: "We do not sell or share your data, except with the email provider that delivers the enquiry to us, or where a competent authority lawfully requires it.",
    },
  },
  {
    h: { ar: "حقوقك", en: "Your rights" },
    b: {
      ar: `يحق لك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها. راسلنا على ${company.emails.info}.`,
      en: `You may ask to see, correct or delete your data. Email us at ${company.emails.info}.`,
    },
  },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/privacy", title: c.title[lang], description: c.intro[lang] });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const lang = (await params).lang as Locale;
  return (
    <>
      <PageHead lang={lang} crumbs={[{ label: c.kicker[lang] }]} title={c.title[lang]} intro={c.intro[lang]} />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_15rem] lg:gap-20">
        <div className="measure grid gap-10">
          {sections.map((s, i) => (
            <section key={s.h.en} id={`p${i + 1}`} aria-labelledby={`p${i + 1}-h`}>
              <h2 id={`p${i + 1}-h`} className="t-h3 mb-3">{s.h[lang]}</h2>
              <p>{s.b[lang]}</p>
            </section>
          ))}
          <p className="t-small text-[var(--color-muted)]">
            {lang === "ar" ? "آخر تحديث: " : "Last updated: "}
            {formatDate(company.revision, lang)}
          </p>
        </div>
        <aside className="hidden lg:block">
          <div className="aside-stick">
            <LevelStaff lang={lang} items={sections.map((s, i) => ({ id: `p${i + 1}`, label: s.h[lang] }))} />
            <div className="honest-note mt-8">
              <p className="t-small">{lang === "ar" ? "أسئلة عن بياناتك؟" : "Questions about your data?"}</p>
              <a className="link mt-1 inline-block whitespace-nowrap text-[0.95rem]" href={`mailto:${company.emails.info}`}>
                <bdi dir="ltr" className="ltr-value">{company.emails.info}</bdi>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
