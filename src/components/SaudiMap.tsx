import { MAP_H, MAP_W, cityXY, saudiPath } from "@/content/map-data";
import { regions } from "@/content/company";
import { NorthArrow } from "./Icons";
import type { Locale } from "@/lib/i18n";

const keys: Record<string, string> = {
  Riyadh: "riyadh", "Al Zulfi": "zulfi", "Al Majmaah": "majmaah", Shaqra: "shaqra", "Al Dawadmi": "dawadmi", Qassim: "qassim",
  Jeddah: "jeddah", Asfan: "asfan", Taif: "taif", Madinah: "madinah", Dammam: "dammam", "Al Khobar": "khobar",
  Abha: "abha", "Khamis Mushait": "khamis", Tabuk: "tabuk", Hail: "hail",
};

/** Survey-plan style map: real outline, north arrow, scale note. Never mirrored. */
export function SaudiMap({ lang }: { lang: Locale }) {
  // Label offsets [dx, dy, anchor]; unlabelled cities still get a marker.
  const labelled: Record<string, [number, number, "start" | "end"]> = {
    riyadh: [18, 6, "start"],
    jeddah: [-12, 8, "end"],
    taif: [12, 14, "start"],
    madinah: [-12, 4, "end"],
    tabuk: [12, 5, "start"],
    hail: [12, 5, "start"],
    qassim: [-12, -4, "end"],
    dammam: [-14, -8, "end"],
    abha: [12, 10, "start"],
  };
  const names: Record<string, string> = {};
  regions.forEach((r) => r.cities.forEach((c) => (names[keys[c.en]] = c[lang])));
  return (
    <figure className="relative" dir="ltr" data-anim="map">
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-auto w-full" role="img" aria-label={lang === "ar" ? "خريطة المملكة العربية السعودية تبين 16 مدينة نفذنا فيها مشاريع" : "Map of Saudi Arabia showing the 16 cities where we have delivered projects"}>
        <path data-outline d={saudiPath} fill="var(--color-wash)" stroke="var(--color-navy)" strokeWidth="1.6" strokeLinejoin="round" />
        <g stroke="var(--color-rule)" strokeWidth="0.6">
          {[1, 2, 3, 4, 5].map((i) => (
            <line key={`v${i}`} x1={(MAP_W / 6) * i} y1="0" x2={(MAP_W / 6) * i} y2={MAP_H} strokeDasharray="2 6" />
          ))}
          {[1, 2, 3, 4].map((i) => (
            <line key={`h${i}`} x1="0" y1={(MAP_H / 5) * i} x2={MAP_W} y2={(MAP_H / 5) * i} strokeDasharray="2 6" />
          ))}
        </g>
        <g stroke="var(--color-steel)" strokeWidth="1" strokeOpacity="0.55" fill="none" aria-hidden="true">
          {Object.entries(cityXY)
            .filter(([k]) => k !== "riyadh")
            .map(([k, [x, y]]) => (
              <line key={k} data-route x1={cityXY.riyadh[0]} y1={cityXY.riyadh[1]} x2={x} y2={y} />
            ))}
        </g>
        {Object.entries(cityXY).map(([k, [x, y]]) => {
          const hq = k === "riyadh";
          return (
            <g key={k} data-pin>
              {hq ? (
                <>
                  <rect x={x - 7} y={y - 7} width="14" height="14" fill="var(--color-deep)" />
                  <rect x={x - 12} y={y - 12} width="24" height="24" fill="none" stroke="var(--color-deep)" strokeWidth="1.4" />
                </>
              ) : (
                <path d={`M${x - 6} ${y - 5} h12 l-6 10 z`} fill="var(--color-navy)" />
              )}
              {labelled[k] && (
                <text
                  x={x + labelled[k][0]}
                  y={y + labelled[k][1]}
                  textAnchor={labelled[k][2]}
                  fontSize={hq ? 18 : 14}
                  fontWeight={hq ? 600 : 450}
                  fill="var(--color-navy)"
                  fontFamily="inherit"
                  stroke="var(--color-wash)"
                  strokeWidth="4"
                  paintOrder="stroke"
                >
                  {names[k]}
                  {hq ? (lang === "ar" ? " (المقر)" : " (HQ)") : ""}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <NorthArrow className="absolute end-2 top-2 size-12 text-[var(--color-navy)]" />
    </figure>
  );
}
