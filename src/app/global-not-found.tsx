import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import "./globals.css";

const readex = Readex_Pro({ subsets: ["arabic", "latin"], display: "swap", variable: "--font-readex" });

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | Page not found",
};

const links = [
  { ar: "الرئيسية", en: "Home", p: "" },
  { ar: "خدماتنا", en: "Services", p: "/services" },
  { ar: "مشاريعنا", en: "Projects", p: "/projects" },
  { ar: "تواصل معنا", en: "Contact", p: "/contact" },
];

/** Bilingual 404 for any URL that matches no route. */
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={readex.variable}>
      <body>
        <main className="wrap grid min-h-svh content-center gap-16 py-20 md:grid-cols-2">
          <section>
            <p className="level mb-6">404</p>
            <h1 className="t-h2">هذه الصفحة غير موجودة</h1>
            <p className="mt-4 text-[var(--color-muted)]">ربما تغيّر الرابط. اختر وجهتك من هنا:</p>
            <ul className="mt-8 grid gap-3">
              {links.map((l) => (
                <li key={l.p}>
                  <a className="link" href={l.p || "/"}>{l.ar}</a>
                </li>
              ))}
            </ul>
          </section>
          <section lang="en" dir="ltr">
            <p className="level mb-6">404</p>
            <h2 className="t-h2">This page does not exist</h2>
            <p className="mt-4 text-[var(--color-muted)]">The link may have changed. Choose where to go:</p>
            <ul className="mt-8 grid gap-3">
              {links.map((l) => (
                <li key={l.p}>
                  <a className="link" href={`/en${l.p}`}>{l.en}</a>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </body>
    </html>
  );
}
