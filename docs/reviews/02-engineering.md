# Review 2: Engineering (lenses: vercel-react-best-practices, core-web-vitals, accessibility, scroll-scrubbed-visual-sequence, security-and-hardening, arabic-rtl-best-practices + playbook)

## Versions on the npm registry, checked 2026-12-13
next 16.5.1 (Node ≥ 20.9), react 19.3.1, next-intl 4.17.2, tailwindcss 4.3.5 (Chrome 111 / Safari 16.4 / Firefox 128), gsap 3.15.1 (all plugins free for commercial use per gsap.com/standard-license), @gsap/react 2.1.2, lenis 1.3.30 (`@studio-freight/lenis` is deprecated), resend 6.44.0, zod 4.6.7, botid 1.5.15.
Next 16 renamed `middleware.ts` to `proxy.ts`, which runs on Node only.
`next/font/google` supports Readex Pro `axes:['HEXP']` (HEXP 0–100, wght 160–700). The font is about 87 KB with HEXP vs 54 KB without.

## Corrections to v0
- Drop "static export": server actions cannot run in one. Use SSG on Vercel plus one server function for the form.
- Routing: next-intl `localePrefix:'as-needed'` needs `proxy.ts`, which puts compute in front of every page, and Vercel has no Middle East region. Proposed: a `[locale]` folder + `generateStaticParams` + `dynamicParams=false` + `next.config` rewrites (`/:path*` → `/ar/:path*`) + a 308 from `/ar/*` to `/*`. This pattern is not documented by next-intl, so prove it in a spike. Fallback: proxy with `localeDetection:false`.
- Boot-script regex: `/^\/(en\/?)?$/` (home pages are `/` and `/en`).
- In-app navigation back to home skips the inline boot script, so the gate must start from JS there. Add e2e tests for first and returning visits on this path.
- Scene copy and frame labels use physical positions matched to the footage, an exception to "logical properties only". Compose the calm zone for the Arabic layout.
- Mobile: a 4:5 crop shows about 26% of the 16:9 width on a 390×844 phone. Compose a centred vertical strata column, or budget a separate portrait shot (+60 credits).
- Overlay links that are faded out must not take focus (WCAG 2.4.7).
- The client's engineer or PrimeGrid signs off utility depths and clearances in the cutaway.
- Lenis on home only. Turn off header prefetch while the scene downloads.

## Performance / accessibility / security
- First-load JS ≤ 180 KB gzipped. No GSAP or Lenis on inner pages. LCP ≤ 2.5 s and CLS ≤ 0.1 at p75. Speed Insights.
- WCAG 2.2 AA: skip-intro link, focus not hidden by the sticky header (2.4.11), targets ≥ 24 px, inert + live region on the splash, contrast checked on the brightest frame, org chart as HTML, tagged PDF. The DGA accessibility requirement is unverified.
- CSP: a static header in next.config; nonces would force every page to render per request. `script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; media-src 'self' blob:; connect-src 'self'` + HSTS + nosniff. No third-party scripts; static map image instead of a Maps iframe. SRI hash mode is experimental: spike it.
- Media served from the same origin (`public/videos/<id>.r1/`, immutable).
- Pin number/date formatting to `ar-SA-u-nu-latn-ca-gregory`. Wrap phones, CR, VAT and kV values in `<bdi dir="ltr">`.
- CI check that fails within 60 days of any licence expiry, plus scheduled rebuilds. The National Address expired 2026-10-13.

## Contact form
Server action (works without JS), zod with length caps, honeypot + minimum fill time + BotID + WAF rate limit (plan tiers unverified). Resend on the client's domain (SPF/DKIM) or their M365 SMTP. Escape all input, store nothing. PDPL notice disclosing cross-border processing. No CV uploads.

## Note
The installed `arabic-rtl-best-practices` skill's Next.js example checks `locale === 'he'`. Don't copy it as written.
