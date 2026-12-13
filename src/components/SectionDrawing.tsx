/**
 * The sectional model drawn as a line section (Section A–A). It is the still
 * tier of the home scene and the line drawing that traces the model in the hold.
 * Physical layout: never mirrored in RTL.
 */
export function SectionDrawing({ className = "" }: { className?: string }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg viewBox="0 0 1600 900" className={className} role="img" aria-labelledby="sd-t" preserveAspectRatio="xMidYMid meet">
      <title id="sd-t">Section A–A through a street: road layers, power cable ducts, water main and sewer below ground; street light and building above.</title>
      <defs>
        <pattern id="sd-earth" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="var(--color-sky)" strokeWidth="0.8" opacity="0.28" />
        </pattern>
        <pattern id="sd-gravel" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.3" fill="var(--color-ice)" opacity="0.45" />
          <circle cx="8" cy="7.5" r="0.9" fill="var(--color-ice)" opacity="0.35" />
        </pattern>
        <pattern id="sd-sand" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.6" fill="var(--color-sand)" opacity="0.7" />
        </pattern>
        <linearGradient id="sd-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c27a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f3c27a" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      {/* Ground mass below datum */}
      <rect x="80" y="430" width="1440" height="400" fill="url(#sd-earth)" />
      {/* Road layers */}
      <rect x="80" y="430" width="900" height="14" fill="var(--color-ice)" opacity="0.9" />
      <rect x="80" y="444" width="900" height="16" fill="var(--color-sky)" opacity="0.45" />
      <rect x="80" y="460" width="900" height="38" fill="url(#sd-gravel)" />
      <rect x="80" y="498" width="900" height="34" fill="url(#sd-sand)" />
      <g style={{ color: "var(--color-ice)" }}>
        <path d="M80 430 H1520 M80 444 H980 M80 460 H980 M80 498 H980 M80 532 H980" {...line} />
        {/* Kerb and pavement */}
        <path d="M980 418 V444 H1010 V430" {...line} />
      </g>

      {/* Trench with duct bank (MV cables) */}
      <g style={{ color: "var(--color-sky)" }}>
        <path d="M300 532 V610 H470 V532" {...line} strokeDasharray="6 5" />
        <rect x="300" y="560" width="170" height="50" fill="url(#sd-sand)" opacity="0.8" />
        {[335, 385, 435].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="585" r="17" {...line} />
            <circle cx={cx} cy="585" r="6" fill="var(--color-steel)" data-energise />
          </g>
        ))}
        <path d="M300 552 H470" stroke="var(--color-brass)" strokeWidth="2" strokeDasharray="10 6" opacity="0.8" />
      </g>

      {/* Water main */}
      <g style={{ color: "var(--color-sky)" }}>
        <path d="M600 532 V700 H760 V532" {...line} strokeDasharray="6 5" />
        <rect x="600" y="650" width="160" height="50" fill="url(#sd-gravel)" />
        <circle cx="680" cy="660" r="38" {...line} fill="var(--color-navy)" />
        <circle cx="680" cy="660" r="31" {...line} />
      </g>

      {/* Sewer, deepest */}
      <g style={{ color: "var(--color-sky)" }}>
        <path d="M790 532 V820 H970 V532" {...line} strokeDasharray="6 5" />
        <rect x="790" y="770" width="180" height="50" fill="url(#sd-gravel)" />
        <circle cx="880" cy="765" r="48" {...line} fill="var(--color-navy)" />
        <circle cx="880" cy="765" r="40" {...line} />
        {/* Manhole shaft */}
        <path d="M850 444 V717 M910 444 V717" {...line} strokeWidth={1} opacity="0.6" />
        <path d="M842 430 H918" stroke="var(--color-ice)" strokeWidth="5" />
      </g>

      {/* Street-light pole fed from the MV duct */}
      <g style={{ color: "var(--color-ice)" }}>
        <path d="M470 585 H530 V430" stroke="var(--color-steel)" strokeWidth="2" fill="none" data-energise />
        <path d="M530 430 V150 Q530 120 560 118 H650" {...line} strokeWidth={2.2} />
        <path d="M630 118 h40 v10 h-40z" fill="var(--color-ice)" />
        <path d="M640 128 L600 260 H710 L660 128" fill="var(--color-sky)" opacity="0.08" />
        <rect x="515" y="420" width="30" height="10" fill="var(--color-ice)" />
      </g>

      {/* Building on the plot: frame, floors, fitted interior, industrial unit at its edge */}
      <g style={{ color: "var(--color-ice)" }}>
        <rect x="1060" y="170" width="380" height="260" fill="url(#sd-warm)" />
        <path d="M1040 170 H1460 M1060 170 V430 M1440 170 V430 M1060 300 H1440" {...line} strokeWidth={2} />
        <path d="M1040 160 H1460 V170 H1040 Z" fill="var(--color-ice)" opacity="0.8" />
        {/* Joinery: panelled wall and counter (Domo) */}
        <g opacity="0.85">
          {[1090, 1110, 1130, 1150, 1170].map((x) => (
            <path key={x} d={`M${x} 315 V415`} {...line} strokeWidth={1} />
          ))}
          <path d="M1200 380 H1300 V430 M1200 380 V430" {...line} />
          <path d="M1200 380 H1300" stroke="var(--color-brass)" strokeWidth="3" />
        </g>
        {/* Upper floor glazing */}
        {[1090, 1180, 1270, 1360].map((x) => (
          <rect key={x} x={x} y="200" width="60" height="70" {...line} strokeWidth={1} />
        ))}
        {/* Industrial unit with I-beam portal */}
        <path d="M1440 250 H1520 V430 M1440 250 L1520 250" {...line} />
        <path d="M1470 260 h20 M1480 260 V430 M1470 430 h20" stroke="var(--color-ice)" strokeWidth="3" />
        {/* Foundations */}
        <path d="M1060 430 V480 H1100 V430 M1400 430 V480 H1440 V430" {...line} />
      </g>

      {/* Datum ±0.00 */}
      <g>
        <path d="M40 430 H70" stroke="var(--color-ice)" strokeWidth="1.5" />
        <path d="M44 410 h18 l-9 14 z" fill="var(--color-ice)" />
        <text x="72" y="406" fill="var(--color-ice)" fontSize="15" fontFamily="inherit" direction="ltr">±0.00</text>
      </g>

      {/* Section cut marks A–A */}
      <g fill="var(--color-ice)" fontFamily="inherit" fontSize="18" fontWeight="600" direction="ltr">
        <path d="M120 60 V100 M1480 60 V100" stroke="var(--color-ice)" strokeWidth="2.5" />
        <path d="M120 100 l-8 -2 8 22 8 -22 z M1480 100 l-8 -2 8 22 8 -22 z" />
        <text x="120" y="50" textAnchor="middle">A</text>
        <text x="1480" y="50" textAnchor="middle">A</text>
      </g>
    </svg>
  );
}
