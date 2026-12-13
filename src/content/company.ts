import type { T } from "@/lib/i18n";

/**
 * Company facts. Source: Energy Arrow Company Profile 2026 (pages 4, 35, 37).
 * Every value here is shown to government reviewers: change only from documents.
 */
export const company = {
  legalName: {
    ar: "شركة سهم الطاقة للمقاولات العامة",
    en: "Energy Arrow General Contracting Company",
  } satisfies T,
  shortName: { ar: "سهم الطاقة", en: "Energy Arrow" } satisfies T,
  legalForm: {
    ar: "شركة ذات مسؤولية محدودة، منشأة صغيرة ومتوسطة معتمدة من منشآت",
    en: "Saudi LLC, Monsha’at-certified SME",
  } satisfies T,
  incorporated: "2024-10-24",
  cr: "7042242342",
  vat: "312614936300003",
  gm: { ar: "م. محمد أمين", en: "Eng. Mohamed Amin" } satisfies T,
  gmTitle: { ar: "المدير العام", en: "General Manager" } satisfies T,
  partner: { ar: "PrimeGrid للهندسة", en: "PrimeGrid Engineering" } satisfies T,
  phones: ["+966596680981", "+966595557004", "+966552911447"],
  /** WhatsApp line. TODO(client): confirm which number answers WhatsApp. */
  whatsapp: "+966596680981",
  emails: {
    info: "info@energy-arrow.com",
    support: "support@energy-arrow.com",
  },
  address: {
    ar: "8154 شارع البلازية، حي المشاعل، الرياض 14325",
    en: "8154 Al Bilaziyah St., Al Mishael Dist., Riyadh 14325",
  } satisfies T,
  city: { ar: "الرياض، المملكة العربية السعودية", en: "Riyadh, Kingdom of Saudi Arabia" } satisfies T,
  hours: {
    ar: "الأحد إلى الخميس، 8:00 ص – 5:00 م",
    en: "Sunday to Thursday, 8:00 am – 5:00 pm",
  } satisfies T,
  /** TODO(client): confirm the reply time the team can commit to. */
  responseTime: { ar: "خلال يوم عمل واحد", en: "within one working day" } satisfies T,
  /** Profile PDF offered for direct download from the header. */
  profilePdf: "/docs/energy-arrow-company-profile-2026.pdf",
  /** Last content revision, printed in the footer title block. */
  revision: "2026-12-13",
} as const;

/** "+966596680981" -> "+966 59 668 0981" */
export function formatPhone(p: string): string {
  const m = p.match(/^\+966(\d{2})(\d{3})(\d{4})$/);
  return m ? `+966 ${m[1]} ${m[2]} ${m[3]}` : p;
}

export const regions: { name: T; cities: T[] }[] = [
  {
    name: { ar: "المنطقة الوسطى", en: "Central" },
    cities: [
      { ar: "الرياض", en: "Riyadh" },
      { ar: "الزلفي", en: "Al Zulfi" },
      { ar: "المجمعة", en: "Al Majmaah" },
      { ar: "شقراء", en: "Shaqra" },
      { ar: "الدوادمي", en: "Al Dawadmi" },
      { ar: "القصيم", en: "Qassim" },
    ],
  },
  {
    name: { ar: "المنطقة الغربية", en: "Western" },
    cities: [
      { ar: "جدة", en: "Jeddah" },
      { ar: "عسفان", en: "Asfan" },
      { ar: "الطائف", en: "Taif" },
      { ar: "المدينة المنورة", en: "Madinah" },
    ],
  },
  {
    name: { ar: "المنطقة الشرقية", en: "Eastern" },
    cities: [
      { ar: "الدمام", en: "Dammam" },
      { ar: "الخبر", en: "Al Khobar" },
    ],
  },
  {
    name: { ar: "المنطقة الجنوبية", en: "Southern" },
    cities: [
      { ar: "أبها", en: "Abha" },
      { ar: "خميس مشيط", en: "Khamis Mushait" },
    ],
  },
  {
    name: { ar: "المنطقة الشمالية", en: "Northern" },
    cities: [
      { ar: "تبوك", en: "Tabuk" },
      { ar: "حائل", en: "Hail" },
    ],
  },
];
