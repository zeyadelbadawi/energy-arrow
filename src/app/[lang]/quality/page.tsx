import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Continue } from "@/components/Continue";
import { LevelStaff } from "@/components/LevelStaff";
import { ui } from "@/content/ui";
import { company } from "@/content/company";
import { href, type Locale, type T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ArrowIcon } from "@/components/Icons";

const c = {
  kicker: { ar: "الجودة والتراخيص", en: "Quality & credentials" },
  title: { ar: "خطّط، اضبط، تحقّق، ثم سلّم موثّقًا", en: "Plan, control, verify, then hand over on record" },
  intro: {
    ar: "كيف نضبط الجودة، ونحمي العاملين والممتلكات، ونحوكم أعمالنا، والتسجيلات النظامية التي يقوم عليها عملنا.",
    en: "How we control quality, protect people and property, govern our work, and the registrations behind it.",
  },
};

const S = {
  qa: { ar: "إدارة الجودة", en: "Quality management" },
  hse: { ar: "الصحة والسلامة والبيئة", en: "Health, safety & environment" },
  esg: { ar: "الاستدامة والحوكمة", en: "Sustainability & ESG" },
  credentials: { ar: "الشهادات والتصنيف", en: "Certificates & classification" },
  documents: { ar: "طلب المستندات", en: "Request documents" },
};

const qa: { t: T; b: T }[] = [
  { t: { ar: "تخطيط الأعمال", en: "Plan the work" }, b: { ar: "اعتماد طرق التنفيذ وخطط الفحص والاختبار وعيّنات المواد قبل بدء العمل.", en: "Method statements, inspection and test plans and material submittals approved before work starts." } },
  { t: { ar: "ضبط التفاصيل", en: "Control the details" }, b: { ar: "إشراف يومي، ونقاط توقف للفحص، ومراجعات مساحية، وفحص كل طبقة قبل التي تليها.", en: "Daily supervision, hold points, survey checks and layer-by-layer inspection." } },
  { t: { ar: "الاختبار والتحقق", en: "Test & verify" }, b: { ar: "اختبارات معملية للتربة والأسفلت، واختبارات الضغط والاستمرارية للشبكات.", en: "Laboratory testing of soils and asphalt; network pressure and continuity testing." } },
  { t: { ar: "التوثيق والتسليم", en: "Document & hand over" }, b: { ar: "سجلات الفحص، والمخططات النهائية كما نُفّذت، والاستلام الرسمي من العميل.", en: "Inspection records, as-built documentation and formal client acceptance." } },
];

const hse: { t: T; b: T }[] = [
  { t: { ar: "معدات الوقاية وانضباط الموقع", en: "PPE & site discipline" }, b: { ar: "معدات وقاية إلزامية، وتعريف بالموقع، واجتماعات سلامة يومية.", en: "Mandatory PPE, site induction and daily toolbox talks." } },
  { t: { ar: "تنظيم الحركة المرورية", en: "Traffic management" }, b: { ar: "حواجز ولوحات إرشادية وفصل آمن بين العمل والحركة في الشوارع المأهولة.", en: "Barriers, signage and safe interfaces for works in live streets." } },
  { t: { ar: "سلامة الحفريات", en: "Excavation safety" }, b: { ar: "تدعيم الخنادق وحماية الحواف، وحفر بتصاريح قرب المرافق القائمة.", en: "Trench support, edge protection and permit-controlled digging near utilities." } },
  { t: { ar: "السلامة الكهربائية", en: "Electrical safety" }, b: { ar: "العزل والإقفال والتعليم، وأفراد مؤهلون للتعامل مع الأنظمة المكهربة.", en: "Isolation, lock-out/tag-out and qualified personnel for energised systems." } },
];

const esg: { t: T; items: T[] }[] = [
  {
    t: { ar: "البيئة", en: "Environmental" },
    items: [
      { ar: "فرز المخلفات والتخلص المسؤول من نواتج الحفر", en: "Waste segregation and responsible disposal of excavated material" },
      { ar: "التحكم في الغبار والضوضاء في المواقع الحضرية", en: "Dust and noise control on urban sites" },
      { ar: "إعادة الطرق والمسطحات إلى حالتها الأصلية", en: "Roads and landscapes restored to original condition" },
      { ar: "تشغيل المعدات بكفاءة لخفض استهلاك الوقود", en: "Efficient equipment use to reduce fuel consumption" },
    ],
  },
  {
    t: { ar: "المجتمع", en: "Social" },
    items: [
      { ar: "تطوير الكفاءات السعودية ودعم مستهدفات التوطين", en: "Developing Saudi talent and supporting Saudization targets" },
      { ar: "الموردون المحليون والمواد السعودية الصنع حيثما نُص عليها", en: "Local suppliers and Saudi-made materials where specified" },
      { ar: "ظروف عمل آمنة لكل عامل", en: "Safe working conditions for every worker" },
    ],
  },
  {
    t: { ar: "الحوكمة", en: "Governance" },
    items: [
      { ar: "رقابة مجلس الإدارة ولجنة المراجعة", en: "Board of Directors and Audit Committee oversight" },
      { ar: "الاستشارات القانونية وإدارة العقود", en: "Legal advisory and contract management" },
      { ar: "ضبط التكاليف والموازنات وأنظمة ERP", en: "Cost control, budgeting and ERP systems" },
      { ar: "النزاهة والمساءلة قيمتان أساسيتان", en: "Integrity and accountability as core values" },
    ],
  },
];

/**
 * Credential slots. The owner asked to keep this section empty until the
 * documents are supplied. Fill `value` and `validTo` only from originals.
 */
const credentialSlots: { name: T }[] = [
  { name: { ar: "تصنيف المقاولين", en: "Contractor classification" } },
  { name: { ar: "شهادات الأيزو", en: "ISO certificates" } },
  { name: { ar: "شهادات واعتمادات أخرى", en: "Other certificates and approvals" } },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/quality">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/quality", title: c.kicker[lang], description: c.intro[lang] });
}

export default async function QualityPage({ params }: PageProps<"/[lang]/quality">) {
  const lang = (await params).lang as Locale;
  const staff = (Object.keys(S) as (keyof typeof S)[]).map((id) => ({ id, label: S[id][lang] }));
  return (
    <>
      <PageHead lang={lang} crumbs={[{ label: c.kicker[lang] }]} kicker={c.kicker[lang]} title={c.title[lang]} intro={c.intro[lang]} image="/images/site/hero-water.jpg" />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_15rem] lg:gap-20">
        <div className="grid gap-24">
          <section id="qa" aria-labelledby="qa-h">
            <h2 id="qa-h" className="level level-line mb-8">{S.qa[lang]}</h2>
            {/* A checklist that ticks itself off as it is read (motion kind "qa"). */}
            <ol className="method method-4 qa-list" data-m="qa" data-n={qa.length} style={{ "--n": qa.length } as React.CSSProperties}>
              {qa.map((m, i) => (
                <li key={m.t.en} style={{ "--i": i } as React.CSSProperties}>
                  <svg className="tk" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10.5l4 4 8-9" pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                  <span className="method-n tnum">{String(i + 1).padStart(2, "0")}</span>
                  <span className="method-t">{m.t[lang]}</span>
                  <span className="method-b">{m.b[lang]}</span>
                </li>
              ))}
            </ol>
            <p className="measure mt-10 text-[var(--color-muted)]">
              {lang === "ar"
                ? "تتولى إدارة جودة مستقلة الصحة والسلامة والامتثال لمعايير الأيزو والتوثيق، وتتبع المدير التنفيذي للمشاريع وسلاسل الإمداد، ونستخدم الاختبارات المعملية للتحقق من المواد والمصنعية قبل التسليم."
                : "A dedicated Quality Management function covers health and safety, ISO compliance and documentation, reporting to the Executive Manager of Projects & Supply Chain. Laboratory testing verifies materials and workmanship before handover."}
            </p>
          </section>

          <section id="hse" aria-labelledby="hse-h">
            <h2 id="hse-h" className="level level-line mb-4">{S.hse[lang]}</h2>
            <p className="t-h3 mb-10" data-m="mask">{lang === "ar" ? "كل عامل يعود إلى بيته سالمًا." : "Every worker goes home safe."}</p>
            <ul className="grid gap-px border border-[var(--color-rule)] bg-[var(--color-rule)] sm:grid-cols-2">
              {hse.map((h) => (
                <li key={h.t.en} className="bg-white p-6">
                  <h3 className="font-medium">{h.t[lang]}</h3>
                  <p className="mt-2 text-[var(--color-muted)]">{h.b[lang]}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="esg" aria-labelledby="esg-h">
            <h2 id="esg-h" className="level level-line mb-4">{S.esg[lang]}</h2>
            <p className="measure mb-10">
              {lang === "ar"
                ? "يدعم نهجنا مستهدفات رؤية المملكة 2030: بناء القدرات المحلية، والتنفيذ المسؤول، والحوكمة السليمة."
                : "Our approach supports the goals of Saudi Vision 2030: local capability, responsible construction and sound governance."}
            </p>
            <div className="grid gap-10 md:grid-cols-3" data-m="ruler">
              {esg.map((e) => (
                <div key={e.t.en} className="rule-top">
                  <h3 className="t-h3">{e.t[lang]}</h3>
                  <ul className="scope-list mt-4 !text-[1rem]">
                    {e.items.map((x) => (
                      <li key={x.en}>{x[lang]}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="credentials" aria-labelledby="credentials-h">
            <h2 id="credentials-h" className="level level-line mb-8">{S.credentials[lang]}</h2>
            <ul className="grid gap-4 sm:grid-cols-3" data-m="frame">
              {credentialSlots.map((s) => (
                <li key={s.name.en} className="cred-slot">
                  <span className="font-medium">{s.name[lang]}</span>
                  <span className="t-small text-[var(--color-muted)]">{lang === "ar" ? "تُضاف قريبًا" : "To be added"}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="documents" aria-labelledby="documents-h" className="honest-note">
            <h2 id="documents-h" className="t-h3">{S.documents[lang]}</h2>
            <p className="mt-3 measure">
              {lang === "ar"
                ? "نرسل نسخًا من السجل التجاري وشهادة الضريبة والتراخيص ومستندات التأهيل المسبق للجهات والمطورين عند الطلب."
                : "We send copies of our commercial registration, VAT certificate, licences and prequalification documents to authorities and developers on request."}
            </p>
            <Link href={href(lang, "/contact?subject=prequalification")} className="btn btn-primary mt-6">
              {ui.requestPrequal[lang]}
              <span className="btn-i" aria-hidden="true"><ArrowIcon /></span>
            </Link>
          </section>
        </div>
        <aside className="hidden lg:block">
          <LevelStaff lang={lang} items={staff} />
        </aside>
      </div>
      <Continue
        lang={lang}
        next={{
          path: "/contact",
          title: lang === "ar" ? "تواصل مع فريقنا" : "Talk to our team",
          body: lang === "ar" ? `مناقصة، أو تأهيل مسبق، أو مشروع، أو طلب لدومو. نرد ${company.responseTime.ar}.` : `A tender, prequalification, a project or a Domo enquiry. We reply ${company.responseTime.en}.`,
        }}
        action={{ path: "/contact?subject=prequalification", label: ui.requestPrequal[lang] }}
      />
    </>
  );
}
