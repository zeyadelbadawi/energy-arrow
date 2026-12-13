import Link from "next/link";
import { SectionDrawing } from "./SectionDrawing";
import { company } from "@/content/company";
import { ui } from "@/content/ui";
import { href, type Locale, type T } from "@/lib/i18n";
import { DownloadIcon } from "./Icons";
import { ScenePlayer } from "./scene/ScenePlayer";
import { Splash } from "./scene/Splash";
import { SCENE_BASE } from "@/lib/scene";

/**
 * Home scene. The H1, offer line and CTAs are real HTML at first paint.
 * Callouts use physical positions matched to the drawing/footage, so they are
 * placed with left/top percentages and never mirrored.
 */
/**
 * x/y place a callout on the drawing (still tier); fx/fy place it on the last frame of the footage,
 * in % of the 16:9 frame. `at` orders them; on the footage they reveal near the end of the move.
 */
type Side = "l" | "c" | "r";
type Callout = { slug: string; path: string; x: number; y: number; side: Side; fx: number; fy: number; fside: Side; at: number; label: T; note: T };
export const callouts: Callout[] = [
  { slug: "electrical-networks", path: "/services/electrical-networks", x: 24.1, y: 61.5, side: "c", fx: 50.4, fy: 50.4, fside: "c", at: 0.14, label: { ar: "شبكات الكهرباء", en: "Electrical networks" }, note: { ar: "كابلات 13.8 و33 ك.ف", en: "13.8 and 33 kV cables" } },
  { slug: "water-sewerage", path: "/services/water-sewerage", x: 47.5, y: 70, side: "c", fx: 62.9, fy: 58.8, fside: "c", at: 0.28, label: { ar: "المياه والصرف الصحي", en: "Water & sewerage" }, note: { ar: "خط مياه وخط صرف انسيابي", en: "Water main and gravity sewer" } },
  { slug: "roads-asphalt", path: "/services/roads-asphalt", x: 9, y: 47.8, side: "l", fx: 26.2, fy: 39.8, fside: "r", at: 0.42, label: { ar: "الطرق والأسفلت", en: "Roads & asphalt" }, note: { ar: "تربة، ردم، أساس، أسفلت", en: "Subgrade, backfill, base, asphalt" } },
  { slug: "civil-fit-out", path: "/services/civil-fit-out", x: 71, y: 17.8, side: "c", fx: 38.4, fy: 20.5, fside: "r", at: 0.6, label: { ar: "الأعمال المدنية والتشطيبات", en: "Civil & fit-out" }, note: { ar: "من الهيكل حتى الواجهة", en: "Structure to façade" } },
  { slug: "domo", path: "/domo", x: 78.1, y: 41.5, side: "c", fx: 54.6, fy: 20.8, fside: "l", at: 0.74, label: { ar: "دومو للأثاث والأخشاب", en: "Domo joinery" }, note: { ar: "أعمال خشبية من مصنعنا", en: "Woodwork from our factory" } },
  { slug: "industrial", path: "/services/industrial", x: 93.5, y: 27.5, side: "r", fx: 70.2, fy: 23.6, fside: "l", at: 0.84, label: { ar: "المقاولات الصناعية", en: "Industrial" }, note: { ar: "منشآت حول التشغيل", en: "Built around operations" } },
];

const copy = {
  h1: {
    ar: "شبكات الكهرباء والمياه والطرق والمباني، من باطن الأرض حتى التسليم",
    en: "Power, water, roads and buildings, from below ground to handover",
  },
  offer: {
    ar: "مقاول سعودي من الرياض ينفّذ أعمال المرافق والبنية التحتية والمباني لجهات خدمية ومطورين في 16 مدينة، بمواصفات الجهات المختصة وتحت مسؤولية واحدة.",
    en: "A Saudi contractor from Riyadh delivering utility, infrastructure and building works for authorities and developers in 16 cities, to authority specifications and under one accountable contract.",
  },
  skip: { ar: "تخطَّ المقطع", en: "Skip the section" },
  primary: { ar: "تعرّف على خدماتنا", en: "Explore our services" },
  poster: {
    ar: "مجسّم مقطعي لموقع عمل: طبقات الطريق، وكابلات الكهرباء، وخط المياه، وخط الصرف الصحي تحت مبنى ومنشأة صناعية",
    en: "Sectional model of a site: road layers, power cables, a water main and a sewer below a building and an industrial unit",
  },
  splash: { ar: "سهم الطاقة للمقاولات العامة", en: "Energy Arrow General Contracting" },
  splashSkip: { ar: "المتابعة دون انتظار", en: "Continue without waiting" },
  loading: { ar: "جارٍ تحميل المقطع", en: "Loading the section" },
};

/**
 * Reveal point on the footage: 0..1 is the camera move, 1..2 the hold on the last frame.
 * Marks sit on the final framing, so they come in as the camera settles and early in the hold.
 */
const reveal = (at: number) => (0.9 + at * 0.4).toFixed(3);

export function HomeScene({ lang }: { lang: Locale }) {
  return (
    <section className="scene on-dark" data-scene aria-labelledby="hero-h">
      <div className="scene-stage">
        <div className="scene-copy wrap">
          <h1 id="hero-h" className="t-display scene-h1">{copy.h1[lang]}</h1>
          <p className="t-lead scene-offer">{copy.offer[lang]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href(lang, "/services")} className="btn btn-primary">{copy.primary[lang]}</Link>
            <a href={company.profilePdf} download className="btn btn-outline">
              <DownloadIcon />
              {ui.profilePdf[lang]}
            </a>
          </div>
        </div>

        <div className="scene-figure">
          <div className="scene-media" data-scene-media>
            {/* Still tier: the drawing. Motion tier: the poster, then the scrubbed footage over it. */}
            <SectionDrawing className="scene-drawing" />
            <picture className="scene-poster">
              <source media="(max-aspect-ratio: 9/10)" type="image/avif" srcSet={`${SCENE_BASE}mobile-poster.avif`} />
              <source media="(max-aspect-ratio: 9/10)" type="image/webp" srcSet={`${SCENE_BASE}mobile-poster.webp`} />
              <source type="image/avif" srcSet={`${SCENE_BASE}poster.avif`} />
              <img src={`${SCENE_BASE}poster.webp`} alt={copy.poster[lang]} fetchPriority="high" decoding="async" />
            </picture>
            <ScenePlayer label={copy.poster[lang]} />
          </div>
        <ol className="scene-callouts" dir="ltr" aria-label={lang === "ar" ? "الأقسام في المقطع" : "Divisions in the section"}>
          {callouts.map((c) => (
            <li
              key={c.slug}
              className="callout"
              data-side={c.side}
              data-fside={c.fside}
              data-at={c.at}
              data-reveal={reveal(c.at)}
              style={{ "--x": `${c.x}%`, "--y": `${c.y}%`, "--fx": `${c.fx}%`, "--fy": `${c.fy}%` } as React.CSSProperties}
            >
              <Link href={href(lang, c.path)} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
                <span className="callout-label">{c.label[lang]}</span>
                <span className="callout-note">{c.note[lang]}</span>
              </Link>
            </li>
          ))}
        </ol>
        </div>

        <a href="#facts" className="scene-skip">{copy.skip[lang]}</a>
      </div>
      <Splash label={copy.splash[lang]} skip={copy.splashSkip[lang]} loading={copy.loading[lang]} />
    </section>
  );
}
