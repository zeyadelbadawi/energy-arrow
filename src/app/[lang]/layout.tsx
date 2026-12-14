import type { Metadata, Viewport } from "next";
import { Readex_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/content/company";
import { ui } from "@/content/ui";
import { dir, isLocale, locales, SITE_URL, type Locale } from "@/lib/i18n";
import { metadataBase } from "@/lib/seo";
import { bootScript } from "@/lib/scene";
import { Motion } from "@/components/Motion";

const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  axes: ["HEXP"],
  display: "swap",
  variable: "--font-readex",
  fallback: ["Alexandria", "Tahoma", "system-ui", "sans-serif"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#061827",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const l = (isLocale(lang) ? lang : "ar") as Locale;
  const name = company.legalName[l];
  return {
    metadataBase,
    title: { default: name, template: `%s | ${company.shortName[l]}` },
    description:
      l === "ar"
        ? "مقاول سعودي في الرياض ينفّذ شبكات الكهرباء والمياه والصرف الصحي والطرق والأسفلت والمباني التجارية والصناعية، مع مصنع دومو للأثاث والأخشاب."
        : "Riyadh-based Saudi contractor delivering power, water and sewerage networks, roads and asphalt, commercial and industrial buildings, with its own Domo furniture factory.",
    applicationName: company.shortName[l],
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE_URL}/#org`,
    name: company.legalName.en,
    alternateName: [company.legalName.ar, company.shortName.en, company.shortName.ar],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/icon-512.png`,
    email: company.emails.info,
    telephone: company.phones,
    foundingDate: company.incorporated,
    vatID: company.vat,
    identifier: { "@type": "PropertyValue", propertyID: "Saudi Unified CR", value: company.cr },
    address: {
      "@type": "PostalAddress",
      streetAddress: "8154 Al Bilaziyah St., Al Mishael Dist.",
      addressLocality: "Riyadh",
      postalCode: "14325",
      addressCountry: "SA",
    },
    areaServed: { "@type": "Country", name: "Saudi Arabia" },
    subOrganization: { "@type": "Organization", name: "Domo Furniture & Wood" },
  };

  return (
    // The boot script sets data-motion / data-splash on <html> before paint, hence suppressHydrationWarning.
    <html lang={lang} dir={dir(lang)} className={readex.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript() }} />
      </head>
      <body>
        <a href="#main" className="sr-only-focusable fixed start-4 top-3 z-[60] bg-[var(--color-navy)] px-4 py-2 text-white">
          {ui.skipToContent[lang]}
        </a>
        <Header lang={lang} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Motion />
        <Footer lang={lang} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
