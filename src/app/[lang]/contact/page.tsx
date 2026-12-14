import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { MailIcon, PhoneIcon } from "@/components/Icons";
import { company, formatPhone } from "@/content/company";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ContactForm } from "./ContactForm";

const c = {
  kicker: { ar: "تواصل معنا", en: "Contact" },
  title: { ar: "لنبنِ الخطوة القادمة معًا", en: "Let’s build what’s next" },
  intro: {
    ar: "مناقصة، أو تأهيل مسبق، أو مشروع جديد، أو طلب لدومو. اختر الموضوع واكتب التفاصيل، ويصل طلبك مباشرة إلى الفريق المختص.",
    en: "A tender, prequalification, a new project or a Domo order. Choose the topic, add the details, and your enquiry goes straight to the right team.",
  },
  direct: { ar: "أو تواصل مباشرة", en: "Or contact us directly" },
  hq: { ar: "المقر الرئيسي", en: "Head office" },
  map: { ar: "افتح الموقع في الخرائط", en: "Open the location in Maps" },
  support: { ar: "الدعم", en: "Support" },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMeta({ lang, path: "/contact", title: c.kicker[lang], description: c.intro[lang] });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const lang = (await params).lang as Locale;
  const mapUrl = "https://maps.google.com/?q=" + encodeURIComponent("8154 Al Bilaziyah St, Al Mishael, Riyadh 14325");
  return (
    <>
      <PageHead lang={lang} crumbs={[{ label: c.kicker[lang] }]} kicker={c.kicker[lang]} title={c.title[lang]} intro={c.intro[lang]} image="/images/site/hero-electrical.jpg" />
      <div className="wrap grid gap-16 py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
        <ContactForm lang={lang} />

        <aside aria-labelledby="direct-h">
          <h2 id="direct-h" className="level level-line mb-8">{c.direct[lang]}</h2>
          <dl className="fact-sheet">
            <div>
              <dt>{ui.phone[lang]}</dt>
              <dd>
                <ul className="grid gap-2">
                  {company.phones.map((p) => (
                    <li key={p}>
                      <a href={`tel:${p}`} className="contact-line">
                        <PhoneIcon />
                        <bdi dir="ltr" className="ltr-value">{formatPhone(p)}</bdi>
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={`https://wa.me/${company.whatsapp.replace("+", "")}`} className="link mt-3" rel="noopener" target="_blank">
                  {ui.whatsapp[lang]}
                </a>
              </dd>
            </div>
            <div>
              <dt>{ui.email[lang]}</dt>
              <dd className="grid gap-2">
                <a href={`mailto:${company.emails.info}`} className="contact-line">
                  <MailIcon />
                  <bdi dir="ltr" className="ltr-value">{company.emails.info}</bdi>
                </a>
                <a href={`mailto:${company.emails.support}`} className="contact-line">
                  <MailIcon />
                  <bdi dir="ltr" className="ltr-value">{company.emails.support}</bdi>
                  <span className="t-small text-[var(--color-muted)]">({c.support[lang]})</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>{c.hq[lang]}</dt>
              <dd>
                {company.address[lang]}
                <a href={mapUrl} className="link mt-2" rel="noopener" target="_blank">{c.map[lang]}</a>
              </dd>
            </div>
            <div>
              <dt>{ui.hours[lang]}</dt>
              <dd>{company.hours[lang]}</dd>
            </div>
            <div>
              <dt>{ui.cr[lang]}</dt>
              <dd><bdi dir="ltr" className="ltr-value">{company.cr}</bdi></dd>
            </div>
            <div>
              <dt>{ui.vat[lang]}</dt>
              <dd><bdi dir="ltr" className="ltr-value">{company.vat}</bdi></dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
