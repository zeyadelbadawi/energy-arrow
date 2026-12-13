"use server";

import { company } from "@/content/company";
import { contactSchema, type ContactState } from "./schema";

const MIN_FILL_MS = 2500;

/**
 * Contact form. Nothing is stored: the enquiry is e-mailed to the company and
 * discarded. Mail goes through Resend when RESEND_API_KEY is set (the sending
 * domain must be verified with SPF/DKIM on energy-arrow.com).
 */
export async function sendEnquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: quiet success for bots that fill every field.
  if (String(form.get("website") ?? "") !== "") return { status: "ok" };

  const raw = Object.fromEntries(form);
  // Echo the visitor's input back so a failed attempt never wipes the form.
  const values: Record<string, string> = {};
  for (const k of ["name", "company", "phone", "email", "subject", "division", "message"]) values[k] = String(raw[k] ?? "").slice(0, 4000);

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => String(i.path[0])))];
    return { status: "invalid", fields, values };
  }
  const d = parsed.data;

  // Minimum fill time. A person using autofill can be this fast too, so they are never told
  // "sent" when nothing went out: they get the retry message with our address instead.
  // `t` is set after hydration; without JavaScript it stays 0 and is not checked.
  const started = Number(form.get("t") ?? 0);
  if (started > 0 && Date.now() - started < MIN_FILL_MS) return { status: "error", values };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry not sent");
    return { status: "error", values };
  }

  const lines = [
    `Subject: ${d.subject}${d.division ? ` (${d.division})` : ""}`,
    `Name: ${d.name}`,
    `Company: ${d.company || "-"}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `Language: ${d.lang}`,
    "",
    d.message,
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? `Energy Arrow website <noreply@energy-arrow.com>`,
        to: [process.env.CONTACT_TO ?? company.emails.info],
        reply_to: d.email,
        subject: `[Website] ${d.subject}: ${d.name}${d.company ? `, ${d.company}` : ""}`,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend responded", res.status);
      return { status: "error", values };
    }
    return { status: "ok" };
  } catch (err) {
    console.error("[contact] send failed", err);
    return { status: "error", values };
  }
}
