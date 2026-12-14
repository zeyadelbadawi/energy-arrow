import Link from "next/link";
import { company } from "@/content/company";
import { ui } from "@/content/ui";
import { href, type Locale, type T } from "@/lib/i18n";
import { ArrowIcon, DownloadIcon } from "./Icons";
import { ScenePlayer } from "./scene/ScenePlayer";
import { Splash } from "./scene/Splash";
import { SCENE_BASE } from "@/lib/scene";

/**
 * Home scene. The H1, offer line and CTAs are real HTML at first paint.
 * Callouts use physical positions matched to the footage, so they are
 * placed with left/top percentages and never mirrored.
 */
/**
 * Marks sit on the last frame of the footage (the wide view of the corridor), in % of the 16:9 frame.
 * The still tier shows that same frame, so one position serves both. `side` says which way the label
 * opens from its leader; `at` orders them as the camera settles.
 */
type Side = "l" | "c" | "r";
type Callout = { slug: string; path: string; x: number; y: number; side: Side; at: number; label: T; note: T };
export const callouts: Callout[] = [
  { slug: "water-sewerage", path: "/services/water-sewerage", x: 46.6, y: 59.6, side: "c", at: 0.1, label: { ar: "المياه والصرف الصحي", en: "Water & sewerage" }, note: { ar: "خطوط وغرف تفتيش", en: "Mains and manholes" } },
  { slug: "roads-asphalt", path: "/services/roads-asphalt", x: 74.5, y: 64, side: "c", at: 0.35, label: { ar: "الطرق والأسفلت", en: "Roads & asphalt" }, note: { ar: "تربة، أساس، أسفلت", en: "Subgrade, base, asphalt" } },
  { slug: "electrical-networks", path: "/services/electrical-networks", x: 87.4, y: 41.6, side: "r", at: 0.6, label: { ar: "شبكات الكهرباء", en: "Electrical networks" }, note: { ar: "كابلات 13.8 و33 ك.ف", en: "13.8 and 33 kV cables" } },
  { slug: "civil-fit-out", path: "/services/civil-fit-out", x: 48.5, y: 12.5, side: "c", at: 0.85, label: { ar: "الأعمال المدنية والمباني", en: "Civil & buildings" }, note: { ar: "من الهيكل حتى التسليم", en: "Structure to handover" } },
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
    ar: "لقطة جوية عند الشروق لموقع عمل على أطراف الرياض: خندق بأنابيب وغرف تفتيش خرسانية، وفريق العمل، وحفّار، وطريق مسفلت حديثًا، وخطوط كهرباء ومحطة توزيع",
    en: "Aerial view at sunrise of a site on the edge of Riyadh: a pipe trench with concrete manholes, the crew, an excavator, a newly paved road, power lines and a distribution kiosk",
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
            <Link href={href(lang, "/services")} className="btn btn-primary">{copy.primary[lang]}<span className="btn-i" aria-hidden="true"><ArrowIcon /></span></Link>
            <a href={company.profilePdf} download className="btn btn-outline">
              <DownloadIcon />
              {ui.profilePdf[lang]}
            </a>
          </div>
        </div>

        <div className="scene-figure">
          <div className="scene-media" data-scene-media>
            {/* Still tier: the wide last frame. Motion tier: the first-frame poster, then the scrubbed footage over it. */}
            <picture className="scene-still">
              <source type="image/avif" srcSet={`${SCENE_BASE}end.avif`} />
              <img src={`${SCENE_BASE}end.webp`} alt={copy.poster[lang]} decoding="async" />
            </picture>
            <picture className="scene-poster">
              <source media="(max-aspect-ratio: 9/10)" type="image/avif" srcSet={`${SCENE_BASE}mobile-poster.avif`} />
              <source media="(max-aspect-ratio: 9/10)" type="image/webp" srcSet={`${SCENE_BASE}mobile-poster.webp`} />
              <source type="image/avif" srcSet={`${SCENE_BASE}poster.avif`} />
              <img src={`${SCENE_BASE}poster.webp`} alt="" fetchPriority="high" decoding="async" />
            </picture>
            <ScenePlayer />
          </div>
        <ol className="scene-callouts" dir="ltr" aria-label={lang === "ar" ? "الأقسام في المقطع" : "Divisions in the section"}>
          {callouts.map((c) => (
            <li
              key={c.slug}
              className="callout"
              data-side={c.side}
              data-at={c.at}
              data-reveal={reveal(c.at)}
              style={{ "--x": `${c.x}%`, "--y": `${c.y}%` } as React.CSSProperties}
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
