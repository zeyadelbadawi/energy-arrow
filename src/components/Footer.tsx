import Link from "next/link";
import { company, formatPhone } from "@/content/company";
import { nav, ui } from "@/content/ui";
import { divisions } from "@/content/services";
import { formatDate, href, type Locale } from "@/lib/i18n";

/** The deepest navy stratum, laid out as a drawing's title block. */
export function Footer({ lang }: { lang: Locale }) {
  const year = new Date(company.revision).getUTCFullYear();
  return (
    <footer data-site-footer className="on-dark bg-[var(--color-navy)] text-white">
      <div className="strata-edge" aria-hidden="true" />
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/lockup-white.svg" alt={company.legalName[lang]} width={220} height={188} className="h-auto w-[200px]" />
            <p className="mt-6 max-w-[28ch] text-[var(--color-ice)]">{ui.footerTag[lang]}</p>
          </div>
          <nav aria-label={ui.sitemap[lang]}>
            <p className="level mb-4">{ui.sitemap[lang]}</p>
            <ul className="grid gap-2">
              <li>
                <Link className="footer-link" href={href(lang, "/")}>{ui.home[lang]}</Link>
              </li>
              {nav.map((n) => (
                <li key={n.path}>
                  <Link className="footer-link" href={href(lang, n.path)}>{n.label[lang]}</Link>
                </li>
              ))}
              <li>
                <Link className="footer-link" href={href(lang, "/privacy")}>{ui.privacy[lang]}</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={lang === "ar" ? "الأقسام" : "Divisions"}>
            <p className="level mb-4">{lang === "ar" ? "الأقسام" : "Divisions"}</p>
            <ul className="grid gap-2">
              {divisions.map((d) => (
                <li key={d.slug}>
                  <Link className="footer-link" href={href(lang, d.path)}>{d.name[lang]}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Title block */}
        <dl className="title-block mt-14">
          <div className="tb-cell tb-wide">
            <dt>{ui.legalName[lang]}</dt>
            <dd>
              <span className="block" lang="ar">{company.legalName.ar}</span>
              <span className="block text-[var(--color-ice)]" lang="en">{company.legalName.en}</span>
            </dd>
          </div>
          <div className="tb-cell">
            <dt>{ui.cr[lang]}</dt>
            <dd><bdi dir="ltr" className="ltr-value">{company.cr}</bdi></dd>
          </div>
          <div className="tb-cell">
            <dt>{ui.vat[lang]}</dt>
            <dd><bdi dir="ltr" className="ltr-value">{company.vat}</bdi></dd>
          </div>
          <div className="tb-cell tb-wide">
            <dt>{ui.address[lang]}</dt>
            <dd>{company.address[lang]}</dd>
          </div>
          <div className="tb-cell">
            <dt>{ui.phone[lang]}</dt>
            <dd>
              <a className="footer-link" href={`tel:${company.phones[0]}`}>
                <bdi dir="ltr" className="ltr-value">{formatPhone(company.phones[0])}</bdi>
              </a>
            </dd>
          </div>
          <div className="tb-cell tb-mail">
            <dt>{ui.email[lang]}</dt>
            <dd>
              <a className="footer-link" href={`mailto:${company.emails.info}`}>
                <bdi dir="ltr" className="ltr-value">{company.emails.info}</bdi>
              </a>
            </dd>
          </div>
          <div className="tb-cell">
            <dt>{ui.revision[lang]}</dt>
            <dd className="tnum">{formatDate(company.revision, lang)}</dd>
          </div>
          <div className="tb-cell">
            <dt>{ui.sheet[lang]}</dt>
            <dd>
              <span className="tnum">EAC-WEB / Rev. 01</span>
            </dd>
          </div>
        </dl>
        <p className="mt-8 text-[0.8125rem] text-[var(--color-ice)]">
          © <span className="tnum">{year}</span> {company.legalName[lang]}. {ui.rights[lang]}.
        </p>
      </div>
    </footer>
  );
}
