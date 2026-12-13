import type { GlyphKind } from "@/content/services";

/**
 * Cross-section glyphs: one per division, drawn like a section detail rather
 * than an icon. Material hatches act as the division key.
 */
export function Glyph({ kind, className = "size-16" }: { kind: GlyphKind; className?: string }) {
  const s = { stroke: "currentColor", strokeWidth: 1.6, fill: "none" } as const;
  const id = `h-${kind}`;
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" data-glyph={kind}>
      <defs>
        <pattern id={`${id}-earth`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
        </pattern>
        <pattern id={`${id}-gravel`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="0.9" fill="currentColor" opacity="0.55" />
        </pattern>
      </defs>
      {kind === "cable" && (
        <>
          <rect x="4" y="4" width="56" height="56" fill={`url(#${id}-earth)`} />
          <circle cx="32" cy="34" r="20" {...s} fill="var(--glyph-bg, #fff)" />
          <circle cx="32" cy="34" r="16.5" {...s} strokeWidth={1} />
          {[
            [32, 25],
            [24.2, 38.5],
            [39.8, 38.5],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="7" {...s} />
              <circle cx={cx} cy={cy} r="3.2" fill="var(--color-steel)" />
            </g>
          ))}
        </>
      )}
      {kind === "pipe" && (
        <>
          <rect x="4" y="4" width="56" height="56" fill={`url(#${id}-earth)`} />
          <path d="M10 60 V30 h44 V60" fill="var(--glyph-bg, #fff)" />
          <rect x="10" y="40" width="44" height="20" fill={`url(#${id}-gravel)`} />
          <path d="M10 60 V30 M54 30 V60" {...s} />
          <circle cx="32" cy="40" r="13" {...s} fill="var(--glyph-bg, #fff)" />
          <circle cx="32" cy="40" r="10" {...s} strokeWidth={1} />
          <path d="M22.5 44 h19" stroke="var(--color-steel)" strokeWidth="5" />
        </>
      )}
      {kind === "road" && (
        <>
          <rect x="4" y="12" width="56" height="6" fill="currentColor" />
          <rect x="4" y="18" width="56" height="7" fill="currentColor" opacity="0.55" />
          <rect x="4" y="25" width="56" height="12" fill={`url(#${id}-gravel)`} />
          <rect x="4" y="37" width="56" height="23" fill={`url(#${id}-earth)`} />
          <path d="M4 12 H60 M4 18 H60 M4 25 H60 M4 37 H60" {...s} strokeWidth={1} />
          <path d="M20 8 v4 M44 8 v4" stroke="var(--color-steel)" strokeWidth="2" />
        </>
      )}
      {kind === "frame" && (
        <>
          <path d="M8 56 H56" {...s} strokeWidth={2.4} />
          <rect x="12" y="20" width="40" height="36" {...s} />
          <path d="M12 20 L32 8 L52 20" {...s} />
          <path d="M12 38 H52" {...s} strokeWidth={1} />
          <rect x="18" y="26" width="9" height="8" fill="var(--color-steel)" />
          <rect x="37" y="26" width="9" height="8" fill="var(--color-steel)" opacity="0.5" />
          <rect x="27" y="44" width="10" height="12" {...s} />
        </>
      )}
      {kind === "beam" && (
        <>
          <path d="M14 10 H50 V17 H35.5 V47 H50 V54 H14 V47 H28.5 V17 H14 Z" {...s} />
          <path d="M14 10 H50 V17 H14 Z M14 47 H50 V54 H14 Z" fill="var(--color-steel)" opacity="0.35" />
          <path d="M8 6 v52 M56 6 v52" {...s} strokeWidth={0.8} strokeDasharray="2 3" />
        </>
      )}
      {kind === "joinery" && (
        <>
          <path
            d="M10 54 V22 C10 22 14 22 16 18 C18 14 16 10 22 10 H54 V18 H30 C26 18 26 24 30 24 H40 V54 Z"
            {...s}
            fill="var(--glyph-bg, #fff)"
          />
          <g opacity="0.45">
            {[16, 22, 28, 34, 40, 46].map((y) => (
              <path key={y} d={`M12 ${y + 4} C 20 ${y + 1}, 30 ${y + 7}, 38 ${y + 4}`} {...s} strokeWidth={0.8} />
            ))}
          </g>
          <path d="M40 30 H54" stroke="var(--color-brass)" strokeWidth="2.4" />
        </>
      )}
    </svg>
  );
}
