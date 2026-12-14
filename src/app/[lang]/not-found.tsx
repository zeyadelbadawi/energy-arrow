import Link from "next/link";

/** Rendered when a page calls notFound(); the global 404 covers unmatched URLs. */
export default function NotFound() {
  return (
    <div className="wrap grid gap-16 py-24 md:grid-cols-2">
      <section lang="ar" dir="rtl">
        <p className="level level-line lost mb-6">404</p>
        <h1 className="t-h2">هذه الصفحة غير موجودة</h1>
        <Link className="link mt-6" href="/">العودة إلى الرئيسية</Link>
      </section>
      <section lang="en" dir="ltr">
        <p className="level level-line lost mb-6">404</p>
        <h2 className="t-h2">This page does not exist</h2>
        <Link className="link mt-6" href="/en">Back to the home page</Link>
      </section>
    </div>
  );
}
