import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Continue } from "@/components/Continue";
import { LevelStaff } from "@/components/LevelStaff";
import { Photo } from "@/components/Photo";
import { company } from "@/content/company";
import { formatDate, type Locale, type T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const c = {
  kicker: { ar: "من نحن", en: "About" },
  title: { ar: "مقاول سعودي واحد، من باطن الأرض حتى التسليم", en: "One Saudi contractor, from below ground to handover" },
  intro: {
    ar: "شركة سهم الطاقة للمقاولات العامة شركة وطنية مقرها الرياض، تنفّذ مشاريع البنية التحتية والمرافق والمباني للجهات الخدمية والمطورين والمشغلين التجاريين في مختلف مناطق المملكة.",
    en: "Energy Arrow General Contracting is a Riyadh-based Saudi company delivering infrastructure, utility network and building works for public utilities, developers and commercial operators across the Kingdom.",
  },
  overview: {
    ar: "ننفّذ شبكات الكهرباء للجهد المنخفض والمتوسط (13.8 و33 ك.ف)، وشبكات المياه والصرف الصحي وتصريف الأمطار، والطرق والأسفلت، والأعمال المدنية حتى تسليم منشآت تجارية وصناعية جاهزة للتشغيل. ونصنع الأثاث والأعمال الخشبية في مصنعنا الخاص، دومو. يدعمنا مكتب فني داخلي وشراكة هندسية مع PrimeGrid للهندسة، فنأخذ المشروع من المخططات التنفيذية حتى أصل مُختبَر ومُشغَّل ومُسلَّم، وفق مواصفات شركة المياه الوطنية والجهات الخدمية والبلدية المختصة.",
    en: "We deliver low- and medium-voltage power networks (13.8 kV and 33 kV), water, sewerage and stormwater networks, roads and asphalt, and civil works through to finished, operational commercial and industrial facilities. Furniture and woodwork are made in our own factory, Domo. Backed by an in-house technical office and an engineering partnership with PrimeGrid Engineering, we take projects from shop drawings to tested, commissioned and handed-over assets, to the specifications of the National Water Company and the relevant utility and municipal authorities.",
  },
};

const solve: { t: T; b: T }[] = [
  {
    t: { ar: "أعمال مرافق مطابقة لاشتراطات الجهات", en: "Authority-compliant utility works" },
    b: { ar: "شبكات تُنفَّذ وتُختبر وتُسلَّم وفق معايير شركة المياه الوطنية وجهات الكهرباء والبلديات.", en: "Networks built, tested and handed over to the standards of the National Water Company and the power and municipal authorities." },
  },
  {
    t: { ar: "تنفيذ آمن داخل الأحياء المأهولة", en: "Safe delivery in live urban sites" },
    b: { ar: "حفر منضبط، وتنظيم للحركة المرورية، وإعادة الشوارع والأسطح إلى حالتها الأصلية.", en: "Controlled excavation, traffic management, and roads and surfaces restored to their original condition." },
  },
  {
    t: { ar: "جهة واحدة مسؤولة", en: "A single point of accountability" },
    b: { ar: "من الهيكل الإنشائي حتى التشطيبات وتنسيق الأعمال الكهروميكانيكية والتسليم التشغيلي، تحت مقاول واحد.", en: "From structural frame to finishes, MEP coordination and operational handover, under one contractor." },
  },
];

const values: T[] = [
  { ar: "المساءلة", en: "Accountability" },
  { ar: "الالتزام تجاه العميل", en: "Customer commitment" },
  { ar: "التحسين المستمر", en: "Continuous improvement" },
  { ar: "النزاهة", en: "Integrity" },
  { ar: "الجودة", en: "Quality" },
  { ar: "العمل بروح الفريق", en: "Teamwork" },
];

const themes: { t: T; b: T }[] = [
  { t: { ar: "التميز التشغيلي", en: "Operational excellence" }, b: { ar: "تخطيط منضبط، وتحكم في الموقع، واختبار وتوثيق في كل مرحلة من التنفيذ.", en: "Disciplined planning, site control, testing and documentation at every stage." } },
  { t: { ar: "كفاءة التكلفة", en: "Cost leadership" }, b: { ar: "فرق متخصصة داخلية، ومصاريف تشغيل مضبوطة، وهندسة قيمية عبر شريكنا الهندسي.", en: "Specialised in-house crews, lean overheads and value engineering through our engineering partner." } },
  { t: { ar: "نمو مدروس", en: "Steady growth" }, b: { ar: "توسيع أعمالنا في المرافق والطرق والصناعة بالتوازي مع برامج البنية التحتية لرؤية المملكة 2030.", en: "Expanding our utility, road and industrial portfolio in step with Vision 2030 infrastructure programmes." } },
];

const markets: { t: T; b: T }[] = [
  { t: { ar: "الجهات الخدمية والبلديات", en: "Public utilities & municipalities" }, b: { ar: "توزيع الكهرباء والمياه والصرف الصحي والطرق", en: "Power distribution, water, sewerage and roads" } },
  { t: { ar: "الضيافة والسكني", en: "Hospitality & residential" }, b: { ar: "غرف الفنادق والفلل والتجهيزات الداخلية", en: "Hotel rooms, villas and interiors" } },
  { t: { ar: "المشغلون التجاريون والمطاعم", en: "Commercial & F&B operators" }, b: { ar: "10 سلاسل مطاعم في 16 مدينة", en: "10 restaurant chains across 16 cities" } },
  { t: { ar: "الصناعة وإنتاج الغذاء", en: "Industrial & food production" }, b: { ar: "منشآت تُبنى حول احتياجات التشغيل", en: "Facilities built around operational needs" } },
];

const org = {
  board: { ar: "مجلس الإدارة", en: "Board of Directors" },
  audit: { ar: "لجنة المراجعة", en: "Audit Committee" },
  gm: { ar: "الرئيس التنفيذي / المدير العام", en: "Group CEO / General Manager" },
  legal: { ar: "المستشار القانوني", en: "Legal Advisor" },
  execs: [
    {
      t: { ar: "المدير التنفيذي للمشاريع وسلاسل الإمداد", en: "Executive Manager, Projects & Supply Chain" },
      units: [
        { t: { ar: "المكتب الفني", en: "Technical Office" }, items: { ar: "الهندسة، التصميم المدني والكهروميكانيكي، المخططات التنفيذية، التسعير والعطاءات، التخطيط", en: "Engineering, civil and MEP design, shop drawings, pricing and bidding, planning" } },
        { t: { ar: "إدارة المشاريع", en: "Projects Management" }, items: { ar: "التنفيذ، التشغيل، ضبط المشاريع والتقارير، إدارة العقود", en: "Execution, commissioning, project control and reporting, contracts management" } },
        { t: { ar: "إدارة الجودة", en: "Quality Management" }, items: { ar: "الصحة والسلامة، الامتثال لمعايير الأيزو، التوثيق", en: "Health and safety, ISO compliance, documentation" } },
        { t: { ar: "سلاسل الإمداد", en: "Supply Chain" }, items: { ar: "المشتريات، الشراء، المستودعات، الخدمات اللوجستية", en: "Procurement, purchasing, warehouse, logistics" } },
      ],
    },
    {
      t: { ar: "المدير التنفيذي للمالية", en: "Executive Manager, Finance" },
      units: [{ t: { ar: "المالية", en: "Finance" }, items: { ar: "ضبط التكاليف، المحاسبة، الموازنات والتخطيط", en: "Cost control, accounting, budgeting and planning" } }],
    },
    {
      t: { ar: "المدير التنفيذي للخدمات المساندة", en: "Executive Manager, Corporate Services" },
      units: [{ t: { ar: "الخدمات المساندة", en: "Corporate Services" }, items: { ar: "الموارد البشرية، الشؤون الإدارية، تقنية المعلومات وأنظمة ERP", en: "HR, administration, IT and ERP" } }],
    },
  ],
};

const partner: T[] = [
  { ar: "الدراسات والتصميم", en: "Studies & design" },
  { ar: "مراجعة التصاميم", en: "Design review" },
  { ar: "المخططات التنفيذية", en: "Shop drawings" },
  { ar: "الحصر والمواصفات", en: "BOQ & specifications" },
  { ar: "الهندسة القيمية", en: "Value engineering" },
  { ar: "الدعم الفني بالموقع", en: "Site technical support" },
];

const S = {
  overview: { ar: "نبذة", en: "Overview" },
  solve: { ar: "ما نحلّه لعملائنا", en: "What we solve" },
  message: { ar: "رسالة الإدارة", en: "Leadership message" },
  vision: { ar: "الرؤية والرسالة والقيم", en: "Vision, mission & values" },
  strategy: { ar: "الاستراتيجية والأسواق", en: "Strategy & markets" },
  governance: { ar: "الهيكل والحوكمة", en: "Structure & governance" },
  partner: { ar: "الشراكة الهندسية", en: "Engineering partnership" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/about", title: c.kicker[lang], description: c.intro[lang] });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const lang = (await params).lang as Locale;
  const staff = (Object.keys(S) as (keyof typeof S)[]).map((id) => ({ id, label: S[id][lang] }));
  const facts: { k: T; v: string; ltr?: boolean }[] = [
    { k: { ar: "الشكل النظامي", en: "Legal form" }, v: company.legalForm[lang] },
    { k: { ar: "المقر الرئيسي", en: "Headquarters" }, v: company.city[lang] },
    { k: { ar: "تاريخ التأسيس", en: "Incorporated" }, v: formatDate(company.incorporated, lang) },
    { k: { ar: "المدير العام", en: "General Manager" }, v: company.gm[lang] },
    { k: { ar: "الشريك الهندسي", en: "Engineering partner" }, v: company.partner[lang] },
    { k: { ar: "ذراع التصنيع", en: "Manufacturing arm" }, v: lang === "ar" ? "مصنع دومو للأثاث والأخشاب" : "Domo Furniture & Wood factory" },
  ];

  const quote = (
    lang === "ar"
      ? "في سهم الطاقة نبدأ بفهم احتياج العميل، ثم ننسّق الحلول الفنية وننفّذها بأمان واحتراف. هدفنا ليس إنجاز نطاق العمل فقط، بل بناء علاقة ثقة تستمر بعد التسليم."
      : "At Energy Arrow, every project begins with understanding what the client actually needs. We then coordinate the right technical solution and deliver it safely and professionally. Our goal is not simply to complete a scope of work. It is to build a relationship of trust that continues long after handover."
  ).split(" ");

  return (
    <>
      <PageHead lang={lang} crumbs={[{ label: c.kicker[lang] }]} kicker={c.kicker[lang]} title={c.title[lang]} intro={c.intro[lang]} image="/images/site/hero-about.jpg" />

      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_15rem] lg:gap-20">
        <div className="grid gap-24">
          <section id="overview" aria-labelledby="overview-h">
            <h2 id="overview-h" className="level level-line mb-8">{S.overview[lang]}</h2>
            <div className="grid gap-10">
              <p className="t-lead measure">{c.overview[lang]}</p>
              <dl className="fact-sheet fact-grid" data-m="draw">
                {facts.map((f) => (
                  <div key={f.k.en}>
                    <dt>{f.k[lang]}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section id="solve" aria-labelledby="solve-h">
            <h2 id="solve-h" className="level level-line mb-8">{S.solve[lang]}</h2>
            <ul className="grid gap-10 md:grid-cols-3" data-m="ruler">
              {solve.map((s) => (
                <li key={s.t.en} className="rule-top">
                  <h3 className="t-h3">{s.t[lang]}</h3>
                  <p className="mt-3 text-[var(--color-muted)]">{s.b[lang]}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="message" aria-labelledby="message-h" data-pin className="on-dark -mx-[var(--gutter)] bg-[var(--color-navy)] px-[var(--gutter)] py-16 text-white md:py-20">
            <h2 id="message-h" className="level mb-10">{S.message[lang]}</h2>
            <figure className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:items-end">
              <Photo src="/images/site/hero-about.jpg" alt="" ratio="4 / 5" sizes="(min-width: 768px) 30vw, 100vw" />
              <div>
                {/* The message lights up word by word as it is read (motion kind "lit"). */}
                <blockquote className="t-h3 !font-light !leading-[1.6]">
                  <p data-m="lit" style={{ "--n": quote.length } as React.CSSProperties}>
                    {quote.map((w, i) => (
                      <span key={i} className="lw" style={{ "--i": i } as React.CSSProperties}>
                        {w}{" "}
                      </span>
                    ))}
                  </p>
                </blockquote>
                <figcaption className="mt-8">
                  <span className="block font-medium">{company.gm[lang]}</span>
                  <span className="text-[var(--color-ice)]">{company.gmTitle[lang]}</span>
                </figcaption>
              </div>
            </figure>
          </section>

          <section id="vision" aria-labelledby="vision-h">
            <h2 id="vision-h" className="level level-line mb-8">{S.vision[lang]}</h2>
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h3 className="t-label mb-3">{lang === "ar" ? "الرؤية" : "Vision"}</h3>
                <p className="t-h3 !font-normal !leading-[1.5]">
                  {lang === "ar"
                    ? "أن نكون المقاول المفضّل لمشاريع البنية التحتية والأعمال الهندسية المتكاملة في المملكة."
                    : "To be the preferred infrastructure and EPC contractor in the Kingdom, creating lasting value through cost-efficient, high-quality delivery."}
                </p>
              </div>
              <div>
                <h3 className="t-label mb-3">{lang === "ar" ? "الرسالة" : "Mission"}</h3>
                <p className="t-h3 !font-normal !leading-[1.5]">
                  {lang === "ar"
                    ? "تقديم حلول احترافية فعّالة التكلفة بجودة عالية عبر التحسين المستمر وتعزيز الحوكمة والمساءلة."
                    : "To deliver professional, cost-effective solutions to high quality standards through continuous improvement, governance and accountability."}
                </p>
              </div>
            </div>
            <h3 className="t-label mt-14 mb-4">{lang === "ar" ? "القيم" : "Values"}</h3>
            <ul className="flex flex-wrap gap-3">
              {values.map((v) => (
                <li key={v.en} className="tag tag-lg">{v[lang]}</li>
              ))}
            </ul>
          </section>

          <section id="strategy" aria-labelledby="strategy-h">
            <h2 id="strategy-h" className="level level-line mb-8">{S.strategy[lang]}</h2>
            <p className="t-lead measure mb-12">
              {lang === "ar"
                ? "مقاول سعودي يركّز على التنفيذ، في نقطة التقاء شبكات المرافق بأعمال المباني، يجمع فرقًا ميدانية ومكتبًا فنيًا داخليًا ودعم شريك هندسي."
                : "A delivery-focused Saudi contractor where utility networks meet building works, combining field crews, an in-house technical office and engineering partnership support."}
            </p>
            <div className="grid gap-14 md:grid-cols-2">
              <ul className="grid gap-8">
                {themes.map((t) => (
                  <li key={t.t.en}>
                    <h3 className="font-medium">{t.t[lang]}</h3>
                    <p className="mt-1 text-[var(--color-muted)]">{t.b[lang]}</p>
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="t-label mb-4">{lang === "ar" ? "الأسواق التي نخدمها" : "Markets we serve"}</h3>
                <ul className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
                  {markets.map((m) => (
                    <li key={m.t.en} className="py-4">
                      <span className="block font-medium">{m.t[lang]}</span>
                      <span className="t-small text-[var(--color-muted)]">{m.b[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="governance" aria-labelledby="governance-h">
            <h2 id="governance-h" className="level level-line mb-8">{S.governance[lang]}</h2>
            <p className="measure mb-10">
              {lang === "ar"
                ? "مجلس إدارة ولجنة مراجعة ومستشار قانوني، وثلاث إدارات تنفيذية تتبع المدير العام. تتبع إدارة الجودة المدير التنفيذي للمشاريع وسلاسل الإمداد."
                : "A board of directors, an audit committee and a legal advisor, with three executive functions reporting to the General Manager. Quality Management reports to the Executive Manager of Projects & Supply Chain."}
            </p>
            <div className="org" data-m="org" role="group" aria-label={lang === "ar" ? "الهيكل التنظيمي" : "Organisation chart"}>
              <div className="org-top">
                <div className="org-box org-strong">{org.board[lang]}</div>
                <div className="org-box">{org.audit[lang]}</div>
              </div>
              <div className="org-top">
                <div className="org-box org-strong">{org.gm[lang]}</div>
                <div className="org-box">{org.legal[lang]}</div>
              </div>
              <ul className="org-execs">
                {org.execs.map((e) => (
                  <li key={e.t.en}>
                    <div className="org-box org-strong">{e.t[lang]}</div>
                    <ul className="org-units">
                      {e.units.map((u) => (
                        <li key={u.t.en}>
                          <span className="block font-medium">{u.t[lang]}</span>
                          <span className="t-small text-[var(--color-muted)]">{u.items[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="partner" aria-labelledby="partner-h">
            <h2 id="partner-h" className="level level-line mb-8">{S.partner[lang]}</h2>
            <div className="grid gap-12 md:grid-cols-2">
              <p className="t-lead">
                {lang === "ar"
                  ? "شراكة استراتيجية مع PrimeGrid للهندسة تربط التنفيذ في الموقع بخدمات الدراسات والتصميم والدعم الفني متعدد التخصصات في مختلف مراحل المشروع، فتقوى عروض المناقصات وعروض التصميم والتنفيذ، وتُحل مشكلات الموقع بسرعة."
                  : "A strategic partnership with PrimeGrid Engineering connects our site delivery with multidisciplinary studies, design and technical support across the project lifecycle, strengthening tenders and design-and-build offers and solving site problems quickly."}
              </p>
              <ul className="grid grid-cols-2 gap-px bg-[var(--color-rule)] border border-[var(--color-rule)]">
                {partner.map((p) => (
                  <li key={p.en} className="bg-white p-5 font-medium">{p[lang]}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
        <aside className="hidden lg:block">
          <LevelStaff lang={lang} items={staff} />
        </aside>
      </div>

      <Continue
        lang={lang}
        next={{
          path: "/services",
          title: lang === "ar" ? "تعرّف على أقسامنا الستة" : "Explore our six divisions",
          body: lang === "ar" ? "نطاق كل قسم ومواصفاته وطريقة تنفيذه ومشاريعه." : "Each division’s scope, standards, method and projects.",
        }}
      />
    </>
  );
}
