"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendEnquiry } from "./actions";
import { subjects, type ContactState, type Subject } from "./schema";
import { company } from "@/content/company";
import { href, type Locale, type T } from "@/lib/i18n";

const L: Record<string, T> = {
  name: { ar: "الاسم", en: "Name" },
  company: { ar: "الجهة أو الشركة", en: "Organisation or company" },
  optional: { ar: "اختياري", en: "optional" },
  phone: { ar: "رقم الجوال", en: "Mobile number" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
  subject: { ar: "موضوع الطلب", en: "What is this about?" },
  message: { ar: "تفاصيل الطلب", en: "Details" },
  messageHint: { ar: "الموقع، ونوع الأعمال، والموعد المتوقع إن وُجد.", en: "Location, type of work and expected timing, if known." },
  send: { ar: "إرسال الطلب", en: "Send enquiry" },
  sending: { ar: "جارٍ الإرسال…", en: "Sending…" },
  privacy: {
    ar: "نستخدم بياناتك للرد على طلبك فقط، ولا نخزّنها في قاعدة بيانات ولا نشاركها، وفق نظام حماية البيانات الشخصية.",
    en: "We use your details only to answer this enquiry. We do not store them in a database or share them, in line with the Personal Data Protection Law.",
  },
  privacyLink: { ar: "سياسة الخصوصية", en: "Privacy notice" },
  invalid: { ar: "راجع الحقول المحددة ثم أعد الإرسال.", en: "Check the highlighted fields, then send again." },
  error: {
    ar: "تعذّر إرسال الطلب الآن. راسلنا مباشرة على",
    en: "We could not send your enquiry just now. Email us directly at",
  },
  okTitle: { ar: "وصلنا طلبك. شكرًا لك.", en: "We have your enquiry. Thank you." },
  okBody: {
    ar: `سيتواصل معك أحد أعضاء فريقنا ${company.responseTime.ar} على الرقم أو البريد الذي أرسلته.`,
    en: `A member of our team will contact you ${company.responseTime.en} on the number or email you gave.`,
  },
  okNext: { ar: "في الأثناء، اطّلع على مشاريعنا", en: "Meanwhile, see our projects" },
};

const subjectLabels: Record<Subject, T> = {
  tender: { ar: "مناقصة أو طلب تسعير", en: "Tender or request for quotation" },
  prequalification: { ar: "تأهيل مسبق أو طلب مستندات", en: "Prequalification or documents" },
  project: { ar: "مشروع جديد", en: "A new project" },
  domo: { ar: "دومو: أثاث وأعمال خشبية", en: "Domo: furniture and woodwork" },
  other: { ar: "أخرى", en: "Something else" },
};

const errText: Record<string, T> = {
  name: { ar: "اكتب اسمك (حرفان على الأقل).", en: "Enter your name (at least two letters)." },
  phone: { ar: "اكتب رقمًا صحيحًا، مثل ‎+966 5X XXX XXXX‎.", en: "Enter a valid number, such as +966 5X XXX XXXX." },
  email: { ar: "اكتب بريدًا إلكترونيًا صحيحًا.", en: "Enter a valid email address." },
  message: { ar: "اكتب تفاصيل الطلب (10 أحرف على الأقل).", en: "Describe your enquiry (at least 10 characters)." },
  subject: { ar: "اختر موضوع الطلب.", en: "Choose a topic." },
};

export function ContactForm({ lang }: { lang: Locale }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const okRef = useRef<HTMLDivElement>(null);
  const errRef = useRef<HTMLParagraphElement>(null);

  // Prefill from the URL (?subject=…&division=…) and stamp the start time.
  // These write to the DOM directly so the page stays fully static.
  useEffect(() => {
    const f = formRef.current;
    if (!f) return;
    const t = f.elements.namedItem("t") as HTMLInputElement;
    if (t.value === "0") t.value = String(Date.now());
    if (state.status !== "idle") return;
    const q = new URLSearchParams(window.location.search);
    const s = q.get("subject");
    if (s && (subjects as readonly string[]).includes(s)) {
      const r = f.querySelector<HTMLInputElement>(`input[name="subject"][value="${s}"]`);
      if (r) r.checked = true;
    }
    const d = q.get("division");
    if (d && /^[a-z-]{2,40}$/.test(d)) (f.elements.namedItem("division") as HTMLInputElement).value = d;
  }, [state.status]);

  useEffect(() => {
    if (state.status === "ok") okRef.current?.focus();
    if (state.status === "invalid" || state.status === "error") errRef.current?.focus();
  }, [state]);

  if (state.status === "ok") {
    return (
      <div ref={okRef} tabIndex={-1} className="form-ok" role="status">
        <svg className="ok-tick" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="22" pathLength={1} />
          <path d="M14 25l7 7 13-15" pathLength={1} />
        </svg>
        <p className="t-h3">{L.okTitle[lang]}</p>
        <p className="mt-3">{L.okBody[lang]}</p>
        <Link href={href(lang, "/projects")} className="link mt-6">{L.okNext[lang]}</Link>
      </div>
    );
  }

  const bad = state.status === "invalid" ? new Set(state.fields) : new Set<string>();
  const v = state.status === "invalid" || state.status === "error" ? state.values : {};
  const chosen = (v.subject as Subject | undefined) ?? "project";
  const field = (name: string) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": bad.has(name) || undefined,
    "aria-describedby": bad.has(name) ? `e-${name}` : undefined,
    defaultValue: v[name] ?? "",
  });
  const err = (name: string) =>
    bad.has(name) ? (
      <p id={`e-${name}`} className="field-err">
        {errText[name]?.[lang]}
      </p>
    ) : null;

  return (
    <form ref={formRef} action={action} className="form" noValidate>
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="t" defaultValue="0" />
      <input type="hidden" name="division" defaultValue={v.division ?? ""} />
      <div className="hp" aria-hidden="true">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {(state.status === "invalid" || state.status === "error") && (
        <p ref={errRef} tabIndex={-1} className="form-alert" role="alert">
          {state.status === "invalid" ? (
            L.invalid[lang]
          ) : (
            <>
              {L.error[lang]}{" "}
              <a href={`mailto:${company.emails.info}`} className="link">
                <bdi dir="ltr">{company.emails.info}</bdi>
              </a>
            </>
          )}
        </p>
      )}

      <fieldset className="field">
        <legend className="field-label">{L.subject[lang]}</legend>
        <div className="choice-grid">
          {subjects.map((s) => (
            <label key={s} className="choice">
              <input type="radio" name="subject" value={s} defaultChecked={s === chosen} />
              <span>{subjectLabels[s][lang]}</span>
            </label>
          ))}
        </div>
        {err("subject")}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label className="field-label" htmlFor="f-name">{L.name[lang]}</label>
          <input {...field("name")} type="text" autoComplete="name" required minLength={2} maxLength={120} />
          {err("name")}
        </div>
        <div className="field">
          <label className="field-label" htmlFor="f-company">
            {L.company[lang]} <span className="font-normal text-[var(--color-muted)]">({L.optional[lang]})</span>
          </label>
          <input {...field("company")} type="text" autoComplete="organization" maxLength={160} />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="f-phone">{L.phone[lang]}</label>
          <input {...field("phone")} type="tel" inputMode="tel" dir="ltr" autoComplete="tel" required placeholder="+966 5X XXX XXXX" />
          {err("phone")}
        </div>
        <div className="field">
          <label className="field-label" htmlFor="f-email">{L.email[lang]}</label>
          <input {...field("email")} type="email" dir="ltr" autoComplete="email" required />
          {err("email")}
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor="f-message">{L.message[lang]}</label>
        <p className="field-hint" id="h-message">{L.messageHint[lang]}</p>
        <textarea {...field("message")} rows={6} required minLength={10} maxLength={4000} aria-describedby={bad.has("message") ? "e-message h-message" : "h-message"} />
        {err("message")}
      </div>

      <p className="t-small text-[var(--color-muted)]">
        {L.privacy[lang]}{" "}
        <Link href={href(lang, "/privacy")} className="link">{L.privacyLink[lang]}</Link>
      </p>

      <div>
        <button type="submit" className="btn btn-primary min-w-48" disabled={pending} aria-disabled={pending} aria-busy={pending || undefined}>
          {pending ? L.sending[lang] : L.send[lang]}
        </button>
      </div>
    </form>
  );
}
