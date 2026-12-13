import type { T } from "@/lib/i18n";

/**
 * Case studies. Source: Company Profile 2026, pages 23–29.
 *
 * Fields marked `placeholder` were not in the profile. The owner asked for
 * stand-in values until the real data arrives; they are listed in
 * docs/CONTENT-TODO.md and must be replaced before launch.
 */
export type Project = {
  slug: string;
  name: T;
  client?: T;
  endBeneficiary?: T;
  location: T;
  region: T;
  sector: T;
  /** Division slugs involved. */
  divisions: string[];
  year: { value: string; placeholder?: boolean };
  status: T;
  summary: T;
  scope: T[];
  /** Generated cover image (illustrative); the real project photos are in `gallery`. */
  hero: string;
  gallery: { src: string; alt: T }[];
};

const completed: T = { ar: "مُنجز", en: "Completed" };

export const projects: Project[] = [
  {
    slug: "al-zulfi-water-sewerage",
    name: { ar: "أعمال شبكات المياه والصرف الصحي بالزلفي", en: "Al Zulfi water & sewerage works" },
    location: { ar: "الزلفي", en: "Al Zulfi" },
    region: { ar: "منطقة الرياض", en: "Riyadh Region" },
    sector: { ar: "المياه والصرف الصحي", en: "Water & wastewater" },
    divisions: ["water-sewerage", "roads-asphalt"],
    year: { value: "2025", placeholder: true },
    status: completed,
    summary: {
      ar: "أعمال شبكات مياه وصرف صحي في الزلفي، نُفّذت داخل أحياء مأهولة مع عناية بالمرافق القائمة وقيود الموقع وجودة إعادة الشوارع. وُثّق التقدم بصور ذات إحداثيات جغرافية.",
      en: "Water and sewerage network works in Al Zulfi, carried out in live streets with care for existing utilities, site constraints and reinstatement quality. Progress was documented with geo-tagged photographs.",
    },
    scope: [
      { ar: "حفر الخنادق وتمديد الأنابيب", en: "Trench excavation and pipe installation" },
      { ar: "غرف تفتيش وغرف مسبقة الصب", en: "Precast manholes and chambers" },
      { ar: "الربط على الشبكات القائمة", en: "Connections to existing networks" },
      { ar: "الردم والدمك وإعادة السطح كما كان", en: "Backfilling, compaction and reinstatement to original condition" },
    ],
    hero: "/images/site/hero-zulfi.jpg",
    gallery: [
      { src: "/images/site/water-manhole-precast.jpg", alt: { ar: "غرفة تفتيش مسبقة الصب في الخندق", en: "Precast manhole set in the trench" } },
      { src: "/images/site/water-trench-pipe.jpg", alt: { ar: "خط أنابيب في الخندق قبل الردم", en: "Pipeline in the trench before backfill" } },
      { src: "/images/site/water-manhole-lift.jpg", alt: { ar: "تركيب حلقة غرفة تفتيش", en: "Placing a manhole ring" } },
      { src: "/images/site/water-trench-geotag.jpg", alt: { ar: "صورة خندق موثقة بالإحداثيات", en: "Trench photo with geo-tag record" } },
      { src: "/images/site/water-manhole-cover.jpg", alt: { ar: "غرفة تفتيش قبل الردم", en: "Manhole before backfilling" } },
    ],
  },
  {
    slug: "sultan-food-facility",
    name: { ar: "منشأة إنتاج غذاء السلطان", en: "Sultan Food production facility" },
    client: { ar: "السلطان للأغذية", en: "Sultan Food" },
    location: { ar: "عسفان، جدة", en: "Asfan, Jeddah" },
    region: { ar: "منطقة مكة المكرمة", en: "Makkah Region" },
    sector: { ar: "صناعي، أغذية", en: "Industrial, food" },
    divisions: ["industrial", "civil-fit-out"],
    year: { value: "2025", placeholder: true },
    status: completed,
    summary: {
      ar: "إنشاء وتشطيب متكامل لمنشأة إنتاج غذائي في عسفان بجدة، يجمع الأعمال المدنية والتشطيبات والمتطلبات الفنية اللازمة لبدء التشغيل يوم الاستلام.",
      en: "Integrated construction and finishing of a food production facility in Asfan, Jeddah, combining civil works, finishes and the technical requirements needed to begin operating on handover.",
    },
    scope: [
      { ar: "الأعمال المدنية والإنشائية", en: "Civil and construction works" },
      { ar: "تشطيبات معمارية وفق معايير إنتاج الغذاء", en: "Architectural finishes to food-production standards" },
      { ar: "المتطلبات الفنية وتنسيق الخدمات", en: "Technical requirements and services coordination" },
      { ar: "الاختبار والتسليم للجاهزية التشغيلية", en: "Testing and handover for operational readiness" },
    ],
    hero: "/images/site/hero-sultan.jpg",
    gallery: [
      { src: "/images/site/ind-food-kitchen.jpg", alt: { ar: "مطبخ مركزي بعد التجهيز", en: "Central kitchen after fit-out" } },
      { src: "/images/site/ind-food-line.jpg", alt: { ar: "منطقة تجهيز بتشطيبات من الستانلس", en: "Preparation area with stainless finishes" } },
    ],
  },
  {
    slug: "nawah-center-dammam",
    name: { ar: "نموذج مركز نواة، الدمام", en: "Nawah Center mock-up, Dammam" },
    client: { ar: "أساس لتطوير وتشغيل المدن الصناعية", en: "ASAS for Developing and Operating Industrial Cities" },
    endBeneficiary: { ar: "الهيئة السعودية للمدن الصناعية ومناطق التقنية (مدن)", en: "Saudi Authority for Industrial Cities and Technology Zones (MODON)" },
    location: { ar: "الدمام", en: "Dammam" },
    region: { ar: "المنطقة الشرقية", en: "Eastern Province" },
    sector: { ar: "المدن الصناعية ومناطق التقنية", en: "Industrial & technology zones" },
    divisions: ["civil-fit-out", "industrial", "domo"],
    year: { value: "2025", placeholder: true },
    status: completed,
    summary: {
      ar: "تجهيز كامل لنموذج مركز نواة في الدمام لصالح شركة أساس، والمستفيد النهائي الهيئة السعودية للمدن الصناعية ومناطق التقنية: تشطيبات مدنية وأعمال كهروميكانيكية وأثاث.",
      en: "Complete fit-out of the Nawah Center mock-up in Dammam for ASAS, with MODON as end beneficiary: civil finishes, MEP and furniture.",
    },
    scope: [
      { ar: "قواطع وأبواب زجاجية وتشطيبات الجدران والأرضيات", en: "Partitions, glazed doors, wall and floor finishes" },
      { ar: "مجاري التكييف وتوزيع الهواء", en: "HVAC ductwork and air distribution" },
      { ar: "حوامل الكابلات والقوى والإنارة المسارية والخطية", en: "Cable trays, power, track and linear lighting" },
      { ar: "تمديدات مكافحة الحريق", en: "Fire-fighting piping" },
      { ar: "الأثاث وطاولات العمل وأحواض النباتات الخشبية", en: "Furniture, work benches and timber planters" },
    ],
    hero: "/images/site/hero-nawah.jpg",
    gallery: [
      { src: "/images/site/nawah-lounge.jpg", alt: { ar: "صالة الاستقبال في نموذج مركز نواة", en: "Lounge in the Nawah Center mock-up" } },
      { src: "/images/site/nawah-lab.jpg", alt: { ar: "مساحة عمل بطاولات وإنارة مسارية", en: "Workspace with benches and track lighting" } },
      { src: "/images/site/nawah-corridor.jpg", alt: { ar: "ممر زجاجي بإنارة خطية", en: "Glazed corridor with linear lighting" } },
    ],
  },
  {
    slug: "taif-hotel",
    name: { ar: "فندق الطائف", en: "Taif Hotel" },
    location: { ar: "الطائف", en: "Taif" },
    region: { ar: "منطقة مكة المكرمة", en: "Makkah Region" },
    sector: { ar: "الضيافة", en: "Hospitality" },
    divisions: ["domo"],
    year: { value: "2025", placeholder: true },
    status: completed,
    summary: {
      ar: "تأثيث وتجهيز غرف النزلاء في فندق بالطائف من مصنع دومو: الأثاث والأعمال الخشبية والتشطيب الداخلي.",
      en: "Guest rooms at a hotel in Taif furnished and fitted by our Domo factory: furniture, woodwork and interior finishing.",
    },
    scope: [
      { ar: "أثاث غرف النزلاء", en: "Guest-room furniture" },
      { ar: "تكسيات وفواصل خشبية", en: "Timber wall panelling and screens" },
      { ar: "أبواب خشبية", en: "Wooden doors" },
      { ar: "التشطيب الداخلي والتركيب", en: "Interior finishing and installation" },
    ],
    hero: "/images/site/hero-taif.jpg",
    gallery: [
      { src: "/images/site/domo-taif-lounge.jpg", alt: { ar: "صالة الفندق بعد التأثيث", en: "Hotel lounge after furnishing" } },
      { src: "/images/site/domo-taif-room.jpg", alt: { ar: "غرفة نزلاء بعد التأثيث", en: "Guest room after furnishing" } },
      { src: "/images/site/domo-taif-suite.jpg", alt: { ar: "جناح بفواصل خشبية ونحاسية", en: "Suite with timber and brass screens" } },
      { src: "/images/site/domo-taif-entry.jpg", alt: { ar: "مدخل غرفة بتكسية خشبية", en: "Room entrance with timber panelling" } },
    ],
  },
  {
    slug: "villa-mohamadya",
    name: { ar: "فيلا المحمدية", en: "Villa Mohamadya" },
    location: { ar: "جدة", en: "Jeddah" },
    region: { ar: "منطقة مكة المكرمة", en: "Makkah Region" },
    sector: { ar: "سكني", en: "Residential" },
    divisions: ["domo"],
    year: { value: "2025", placeholder: true },
    status: completed,
    summary: {
      ar: "أثاث وأعمال خشبية وتشطيب داخلي لفيلا سكنية في حي المحمدية بجدة، من مصنع دومو.",
      en: "Furniture, woodwork and interior finishing for a private villa in Jeddah, made by our Domo factory.",
    },
    scope: [
      { ar: "غرف النوم والمعيشة", en: "Bedrooms and living areas" },
      { ar: "غرفة الطعام", en: "Dining room" },
      { ar: "مكتب ومكتبة خشبية", en: "Study and timber shelving" },
      { ar: "التشطيب الداخلي", en: "Interior finishing" },
    ],
    hero: "/images/site/hero-villa.jpg",
    gallery: [
      { src: "/images/site/domo-villa-dining.jpg", alt: { ar: "غرفة الطعام في الفيلا", en: "Villa dining room" } },
      { src: "/images/site/domo-villa-bedroom.jpg", alt: { ar: "غرفة نوم في الفيلا", en: "Villa bedroom" } },
      { src: "/images/site/domo-villa-study.jpg", alt: { ar: "مكتب بأرفف خشبية", en: "Study with timber shelving" } },
    ],
  },
  {
    slug: "restaurant-chains",
    name: { ar: "عشر سلاسل مطاعم في 16 مدينة", en: "Ten restaurant chains in 16 cities" },
    location: { ar: "16 مدينة", en: "16 cities" },
    region: { ar: "5 مناطق", en: "5 regions" },
    sector: { ar: "تجاري، مطاعم", en: "Commercial, F&B" },
    divisions: ["civil-fit-out", "domo"],
    year: { value: "2024–2026", placeholder: true },
    status: { ar: "مستمر", en: "Ongoing" },
    summary: {
      ar: "تجهيز فروع عشر سلاسل مطاعم في مختلف مناطق المملكة وتسليمها جاهزة للتشغيل: التشطيب الداخلي والواجهات والأعمال الخشبية من مصنع دومو.",
      en: "Branches of ten restaurant chains fitted out across the Kingdom and handed over ready to operate: interiors, façades and woodwork from our Domo factory.",
    },
    scope: [
      { ar: "التجهيز والتشطيب الداخلي", en: "Fit-out and interior finishing" },
      { ar: "الواجهات بهوية العلامة", en: "Branded façades" },
      { ar: "الأعمال الخشبية", en: "Woodwork" },
      { ar: "التسليم جاهزًا للتشغيل", en: "Handover ready to operate" },
    ],
    hero: "/images/site/hero-restaurant.jpg",
    gallery: [
      { src: "/images/site/fitout-bunbastic.jpg", alt: { ar: "واجهة مطعم بنباستك ليلًا", en: "Bunbastic restaurant façade at night" } },
      { src: "/images/site/fitout-sultan-delight.jpg", alt: { ar: "فرع سلطان دي لايت برجر", en: "Sultan Delight Burger branch" } },
      { src: "/images/site/fitout-tndr-corner.jpg", alt: { ar: "فرع تندر", en: "TNDR branch" } },
      { src: "/images/site/fitout-foil-burger.jpg", alt: { ar: "فرع فويل برجر", en: "Foil Burger branch" } },
      { src: "/images/site/fitout-pizza-dealer.jpg", alt: { ar: "فرع بيتزا ديلر", en: "Pizza Dealer branch" } },
      { src: "/images/site/fitout-smpl-night.jpg", alt: { ar: "فرع سيمبل برجر ليلًا", en: "SMPL BRGR branch at night" } },
      { src: "/images/site/fitout-noura-interior.jpg", alt: { ar: "صالة فرع نورا برجر", en: "Noura Burger dining area" } },
    ],
  },
];

/** Restaurant chains and the cities where branches were delivered (profile p.24). */
export const chains: { name: T; cities: T }[] = [
  { name: { ar: "سلطان دي لايت برجر", en: "Sultan Delight Burger" }, cities: { ar: "الرياض، أبها، تبوك، جدة، المدينة، القصيم، خميس مشيط، الدمام، الخبر، الطائف", en: "Riyadh, Abha, Tabuk, Jeddah, Madinah, Qassim, Khamis Mushait, Dammam, Al Khobar, Taif" } },
  { name: { ar: "تندر", en: "TNDR" }, cities: { ar: "الرياض، أبها، تبوك، جدة، القصيم، المدينة", en: "Riyadh, Abha, Tabuk, Jeddah, Qassim, Madinah" } },
  { name: { ar: "كبير الحلا", en: "Kabeer Al Hala" }, cities: { ar: "حائل، الرياض، القصيم، شقراء، الدوادمي، المجمعة", en: "Hail, Riyadh, Qassim, Shaqra, Al Dawadmi, Al Majmaah" } },
  { name: { ar: "بنباستك", en: "Bunbastic" }, cities: { ar: "الطائف، جدة", en: "Taif, Jeddah" } },
  { name: { ar: "سيمبل برجر", en: "SMPL BRGR" }, cities: { ar: "جدة", en: "Jeddah" } },
  { name: { ar: "بيتزا ديلر", en: "Pizza Dealer" }, cities: { ar: "جدة", en: "Jeddah" } },
  { name: { ar: "نورا برجر", en: "Noura Burger" }, cities: { ar: "المدينة المنورة", en: "Madinah" } },
  { name: { ar: "فويل برجر", en: "Foil Burger" }, cities: { ar: "المدينة المنورة", en: "Madinah" } },
  { name: { ar: "حبيبي", en: "Habibi" }, cities: { ar: "—", en: "—" } },
  { name: { ar: "بيتزا 911", en: "Pizza 911" }, cities: { ar: "الرياض، جدة", en: "Riyadh, Jeddah" } },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
