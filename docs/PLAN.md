# Energy Arrow: corporate website plan (v1, reviewed)

**Status:** approved by the owner. Built; see the commit history. Decisions taken after approval: imagery and video come from the owner's own GenStudio ("Zoz Studio") service, not Higgsfield or Magnific; DACTVIA is not mentioned anywhere on the site; no careers page.

**Reviews applied:**
- [UX/IA](reviews/01-ux-ia.md)
- [Engineering](reviews/02-engineering.md)
- [Design / anti-slop](reviews/03-design.md)

**Inputs:** the client's three PDFs, the [reference research](research.md) and the scroll-scene playbook.

---

## 1. What we know

### Company
- **Legal name:** Energy Arrow General Contracting Co. (EAC), شركة سهم الطاقة للمقاولات العامة.
- **Status:** Saudi LLC, Monsha'at-certified SME, incorporated 24 Oct 2024.
- **HQ:** Al Mishael, Riyadh.
- **GM:** Eng. Mohamed Amin.
- **Engineering partner:** PrimeGrid Engineering.
- **Furniture factory:** Domo Furniture & Wood (دومو).

### Six divisions
1. **Electrical networks:** MV 13.8 and 33 kV, LV, cables, substations, transformers, street lighting, connections.
2. **Water & sewerage:** pressurised and gravity networks, to National Water Company (NWC) specifications.
3. **Roads, earthworks & asphalt:** subgrade → backfill → base course → asphalt → laboratory checks.
4. **Civil, finishing & commercial fit-out:** structure to finishes, façades, operational readiness.
5. **Industrial contracting:** facilities built around production and hygiene requirements.
6. **Domo:** hotel and residential rooms, doors, kitchens, décor, majlis seating, flooring.

### Proof
- Al Zulfi water & sewerage works
- Sultan Food production facility (Asfan, Jeddah)
- Nawah Center mock-up (Dammam), for ASAS, with MODON as end beneficiary
- Taif Hotel and Villa Mohamadya (Domo)
- 10 restaurant chains in 16 cities across 5 regions
- Board, audit committee and legal advisor
- 5-step delivery method, 4-step quality cycle, HSE and ESG

### Licences

| Licence | Number | Status |
|---|---|---|
| Commercial Registration | 7042242342 | Valid |
| VAT | 312614936300003 | Valid |
| MIM industrial licence | — | Valid to 2027-10-05 |
| Monsha'at SME | — | Valid to 2027-12-09 |
| National Address (RNMA8154) | — | **Expired 2026-10-13. Renew before launch, or the item is hidden.** |

### Gaps, kept honest
The site must not overclaim, because ministry reviewers check original documents. These are missing from the files:
- No ISO certificates.
- No contractor classification (تصنيف).
- No staff numbers or equipment list.
- No projects listed for the electrical or roads divisions.
- The government logos on page 30 of the profile are not linked to any stated project.

### Brand

**Logo.** It exists only as a raster image. We redraw it as SVG with Arabic and English lockups plus mono and negative versions, keeping the design unchanged.

Its form has two parts:
- curved bands stacked as **layers**;
- an arrow-bolt **cutting through** them.

**Sampled palette:**

| Name | Hex |
|---|---|
| Navy | `#061827` |
| Steel | `#4896C6` |
| Sky | `#84C0E4` |
| Ice | `#A8D8E4` |
| Deep | `#186C90` |
| Wash | `#EEF6FB` |
| Domo navy | `#06122A` |
| Domo gold | `#DCAA46` |

**Photos.** Real project photos are about 1280 px, extracted from the PDFs. We need the original files. Several images in the Domo profile look like stock or AI renders, and they will not be presented as Domo's own work.

---

## 2. The site's job

> In under a minute, a ministry or utility reviewer is sure this is a real, compliant and capable Saudi contractor, and knows how to reach them or get their documents.

The wow factor serves that job and never delays it.

**Audiences, in order:**
1. Government, ministry and utility reviewers (Arabic first).
2. Developers and main contractors.
3. F&B and hospitality brands (fit-out and Domo).

---

## 3. Sitemap, navigation, URLs

Arabic is the default at `/`, English is at `/en`. Slugs are in English and shared by both languages. The language switch keeps the visitor on the same page, and the site never redirects by browser language. `x-default` points to `/`.

```
Home                     /                                 /en
About                    /about                            /en/about
Services                 /services                         /en/services
  Electrical networks    /services/electrical-networks     /en/services/electrical-networks
  Water & sewerage       /services/water-sewerage          …
  Roads & asphalt        /services/roads-asphalt
  Civil & fit-out        /services/civil-fit-out
  Industrial             /services/industrial
  Domo (6th division)    /domo                             /en/domo
Projects                 /projects                         /en/projects
  Al Zulfi               /projects/al-zulfi-water-sewerage
  Sultan Food            /projects/sultan-food-facility
  Nawah Center           /projects/nawah-center-dammam
  Taif Hotel             /projects/taif-hotel
  Villa Mohamadya        /projects/villa-mohamadya
  Restaurant chains      /projects/restaurant-chains
Quality & Credentials    /quality                          /en/quality
Contact                  /contact                          /en/contact
Privacy (PDPL)           /privacy                          /en/privacy
404                      bilingual, with links to the main pages
```

**Main navigation (6 items):**

| English | Arabic |
|---|---|
| About | من نحن |
| Services | خدماتنا |
| Projects | مشاريعنا |
| Quality & Credentials | الجودة والتراخيص |
| Domo | دومو |
| Contact | تواصل معنا |

It also carries:
- **Language switch:** "English" on Arabic pages and "العربية" on English pages, each marked with its own `lang`.
- **One action button:** "Company profile (PDF)", a direct download with no form.

On mobile the menu is full-screen with the switch and the download inside it.

---

## 4. Wayfinding: nobody gets stuck

These apply to every page:
- **Header:** sticky, with the current section highlighted.
- **Breadcrumbs** on all inner pages, with the separator mirrored in RTL.
- **Links say where they go.** Never "Read more".
- **Continue block** at the end of every page: one main next step plus one action. The main path runs Home → About → Services → a service → a case study → Quality → Contact.
- **Footer as a drawing title block** (§5): sitemap, legal name AR/EN, CR, VAT, licences and a revision (last-updated) date.

Per page type:
- **Service pages:** a level staff in the inline-end margin, which is a real `<nav>` (Scope · Standards · Method · Projects · Discuss). Previous/next division links. "Discuss a project" opens Contact with the subject already chosen.
- **Case studies:** back to Projects with the reader's place kept, the divisions involved, the next case study, and contact.
- **Quality page:** a level-staff nav (QA · HSE · ESG · Governance · Licences · Documents).
- **Domo:** keeps the main header, with a clear route back to Energy Arrow.
- **Contact:** the success state says what happens next and the reply time, then links onward.
- **Explaining everything:** one plain intro line per service, plus short glossary hints (MV/LV, kV, gravity network).

---

## 5. Visual direction: "Section A–A" (المقطع أ–أ)

**The idea.** A contractor's most honest drawing is the cross-section. Its section mark is a cut line with an **arrow** at each end, which is the company's name and the logo's gesture (layers cut by a bolt) in one real engineering symbol.

### Signature devices

Each device carries real information.

**Datum line ±0.00.** Above the line sits finished work (photographs, outcomes). Below it sits the method (scope, standards, tests). The line weights follow the logo's thick and thin band rhythm, not hairlines everywhere.

**Level staff.** The in-page navigation and progress indicator on long pages. Each section is a ▽ level mark with its name; there are no 01/02 numbers.

**Section cut A–A.** Marks the start of a new "view", at most two or three times per page. Between light and dark grounds, the band edges are hard and stepped. No gradient fades.

**Cross-section glyphs instead of icons.** One per division:
- a 3-core MV cable;
- a pipe on its bedding;
- road layers;
- a steel I-beam (industrial);
- a joinery moulding profile (Domo).

Standard material hatches (earth, gravel, concrete, timber) act as division keys.

**Photos.** Panoramic slices of one site at different depths: trench, pipe, reinstated surface. This also works around the 1280 px source limit. One bolt-angle crop per service hero, never more. All photos graded to one look.

**Projects as a drawing schedule.** Client, location, sector, scope and year, with photos. This follows the strongest proof pattern in the research (Nesma & Partners).

**Footer.** The deepest navy stratum, laid out as the drawing's title block.

### Colour
- **Light grounds** on every reading page. Credentials stay light and printable.
- **Dark** only for the scene, the footer and Domo.
- **Action colour:** deep `#186C90` (5.86:1 on white, AA) or navy. Steel `#4896C6` is 3.25:1 and fails AA, so it is used only for fills and lines.
- **Sky and ice:** lines and marks on navy.
- **Sand** (subgrade): only as a material colour inside diagrams and sections, never as the page ground.
- **Domo gold:** brushed brass, never a gradient or foil.

### Type
**Readex Pro** is one family covering Arabic and Latin, verified on Google Fonts with `wght` 160–700 and a `HEXP` width axis that `next/font` supports. HEXP is for display only. **Alexandria** is the fallback.

The first deliverable is a type specimen, testing:
- whether HEXP actually widens the Arabic letters;
- whether `tnum` (tabular figures) exists;
- how the 600–700 Arabic weights look in display sizes.

**Scale:** major third (1.25).

| Role | Size | Line height |
|---|---|---|
| Arabic body | 18 px | 1.7 |
| English body | 17 px | 1.55 |
| Display | clamp(2.5rem, 5vw, 4.5rem) | — (weight about 550) |

**Rules:**
- Arabic is never letter-spaced.
- English is never set in all caps.
- Western digits in both languages, so values match the documents reviewers cross-check.
- Tabular figures in tables.
- `<bdi dir="ltr">` around CR, VAT, phone numbers, kV values and email addresses.
- Dates formatted with `ar-SA-u-nu-latn-ca-gregory`, with Hijri shown beside Gregorian in the licences table.

### Motion
- One authored moment: the scene, plus the splash.
- Quiet, functional micro-interactions on hover, focus and press.
- No fade-up on every section.
- No Lenis outside the home page.

### Banned on this site
- Hero sliders and rotating slogans.
- Counters as proof.
- Logo walls.
- Icon-in-circle steps.
- Pulsing map dots.
- Blue glow on everything.
- Middle-dot meta strings.
- All-caps eyebrow labels.
- "→" on every link.
- Fake testimonials.
- Stock hard-hat photos.
- Template leftovers.

---

## 6. Home page

1. **Scroll scene** (§7). The H1, offer line and both CTAs are real HTML at first paint.
   - H1 draft: «شبكات الكهرباء والمياه والطرق والمباني… من باطن الأرض حتى التسليم» ("Electricity, water, roads and buildings: from below ground to handover"). Copy is written in Arabic first, not translated.
   - A **"Skip intro"** link inside the scene jumps to the facts band.
2. **Company facts band**, styled as a title block: legal name, CR, VAT, Monsha'at, MIM licence, HQ, founding year, GM, and the PDF button.
3. **Projects schedule:** 3 case studies plus the restaurant-chains band, linking to Projects.
4. **How we deliver:** the 5 steps along the datum line. This is a real sequence, so numbering it is honest. Vertical on phones, mirrored in RTL.
5. **Divisions:** a compact six-row index linking to each division page. These are not six cards repeating the scene.
6. **Map:** 16 cities in 5 regions, drawn as a survey plan with a north arrow and real data. Never mirrored.
7. **Contact block and Continue.**

---

## 7. The scroll scene: "the sectional model"

**Concept.** A physical sectional model at 1:50 of a Saudi street, cut cleanly, on a dark plinth in a black studio, shot like product photography. It is not a smart-city render.
- **Materials:** Najdi sand subgrade, gravel, charcoal asphalt, a machined cut face, and a building in oak and basswood (the link to Domo).
- **Layers, top to bottom:**
  - asphalt layers;
  - a street-light pole;
  - a fitted commercial building with an industrial unit at its edge;
  - below ground: MV cable ducts, a water main, and a sewer deepest.
- **Engineering check:** depths and clearances must be signed off by the client's engineer or PrimeGrid.

**Start frame.** Medium-close on the cut face of the duct bank: three ducts, the water main, the sewer pipe, gravel bedding, and the road layers visible above. It is no more than about 4× tighter than the end frame, and is generated from the 4K end frame used as reference.

**End frame.** The whole model with the plinth edges visible. The calm copy zone is **vertical**: dark deep ground below, black studio above. That composition works identically in Arabic and English, so the footage is never mirrored.

**Camera.** A slow pull-back and rise, about 10 s, with no orbit.

**Lighting change** (the only change; no objects appear). A cold raking work-light becomes energised. **One** thin steel-blue light travels along the MV cable and up the street-light pole, and the building interior glows warm. This is "the arrow".

**Overlay choreography.** These are targets only; the final percentages are re-keyed from the rendered frames.

| Progress | What appears |
|---|---|
| Lead | H1 and the offer line |
| 8–14% | H1 fades out |
| 14% | Electrical networks |
| 28% | Water & sewerage |
| 42% | Roads & asphalt (subgrade / backfill / base course / asphalt) |
| 60% | Civil & fit-out |
| 74% | Domo joinery |
| 84% | Industrial |

How the callouts behave:
- They **accumulate** like a real annotated section; they do not fade away.
- They are not links and cannot take focus while the camera moves.
- **In the hold** the frame is static: an SVG line drawing traces the model, the A–A mark draws in, the labels become links, and the CTAs appear.
- **Handoff:** the model's layer lines run out of the frame as the rules of the next block, and the page turns light ("from underground to daylight").
- Scene copy and frame labels use physical positions matched to the footage. This is the one exception to the logical-properties rule.

**Scroll length.**
- Desktop: lead 10vh, move 170vh, hold 40vh, about 220vh in total.
- Phone: about 150vh.
- A level-mark progress rail runs alongside.

**Phone.** A 4:5 crop shows only about 26% of the 16:9 width on a 390 px phone. Two options:
- **Recommended:** a separate 9:16 portrait shot of the same model, about 60 credits.
- **Fallback:** compose a centred vertical column in the 16:9 frame.

**Still tier.** Reduced motion, Save-Data and 2G get the end-frame poster with every label in its final state, in normal flow, with no splash.

**Splash** (home only; inner pages are never gated). The logo's bands fill one stratum at a time as bytes arrive, then the bolt cut appears as a blade of light. On exit, the bolt's tip extends downward and lands on the cable light in the start frame.
- No percentage and no "loading" text.
- Return visits get a 0.25 s cover.
- After 8 s with no progress a way out appears. On a slow line the site switches to stills.

**Alternatives considered and rejected:**
- **(B) A real street descending into a trench:** Arabic signage, number plates and faces mean fake lettering and morphing.
- **(C) A drone shot of a road at night:** the generic shot every contractor already has.

### Generation (as built)

All keyframes, the scene shot and its upscale run on the owner's GenStudio service ("Zoz Studio"): qwen-image-2512 for keyframes, ltx-2.5 for the shot, SeedVR2 for upscaling. Higgsfield and Magnific are not used. Every cut is encoded with `scripts/encode-scene.py` into a new revision folder under `public/videos/`.

---|---|
| Nano Banana 2.1 4K keyframe | 3 each |
| Kling 3.0 start+end frame, 4K, 10 s, silent | 60 |
| Same shot at 15 s | 90 |

| Budget | Credits |
|---|---|
| Minimum (2 keyframes + iterations ≈ 18, 1 shot 60) | ≈ 80 |
| With the portrait shot | ≈ 140 |
| Worst case (2 retries per shot) | ≈ 320 |

**Current balances:** Higgsfield 0 (free plan); Magnific 95 (about one 2K image, no video). Credits are needed before Phase 2. Every job is priced and approved before it runs, and every job is logged.

---

## 8. Other pages

**About**
- Overview and the problems the company solves.
- GM message, with his photo.
- Vision, mission and values.
- Strategy and markets.
- Governance: board, audit committee, legal advisor, and an org chart in HTML.
- The PrimeGrid partnership.
- **Group structure:** how EAC, Domo and PrimeGrid relate.
- Vision 2030 and Saudization, stated only as far as the profile states them.

**Service pages (×5)**
- A plain intro line.
- Scope.
- Standards (NWC, utility, municipal).
- A method diagram where it is real: road layers; excavate → lay → test → reinstate.
- Testing and QC.
- Projects. Where none exist, say so honestly and offer the method plus "Request capability statement".

**Domo**
- Sub-brand treatment in navy and brass.
- Product lines.
- Taif Hotel, Villa Mohamadya and restaurant joinery, using real photos only.

**Projects**
- Grouped by division (only 6 case studies, so no filters).
- A schedule table plus photos.
- Each case study: client, location, region, sector, scope, photos, and dates or values where the client provides them.

**Quality & Credentials**
- The QA cycle, HSE pillars and ESG.
- A licences table: issuer, number, validity (Gregorian and Hijri), status, PDF copy and "last updated".
- Whistleblowing/ethics contact, if the client approves it.
- "Request prequalification documents" opens Contact with the subject already chosen.

**Contact**
- **Form fields:** name, company, phone, email, subject (Tender / Prequalification / Project / Domo), message.
- **Details:** three phone numbers (tap to call, WhatsApp), email, address, a static map image with a link (no Google Maps iframe), CR/VAT and working hours.
- A PDPL notice at the form.

---

## 9. Engineering

### Versions
Checked on npm on 2026-12-13. Re-check at kick-off.

| Package | Version |
|---|---|
| next | 16.5.1 |
| react | 19.3.1 |
| tailwindcss | 4.3.5 |
| next-intl | 4.17.2 |
| gsap | 3.15.1 (free for commercial use, plugins included) |
| @gsap/react | 2.1.2 |
| lenis | 1.3.30 (home only) |
| zod | 4.6.7 |
| resend | 6.44.0 (or the client's SMTP) |
| botid | 1.5.15 |

TypeScript in strict mode.

### Rendering
- Every page is prerendered (SSG) on Vercel, with one server function for the form. **No static export**, because server actions can't run in one.

### Routing
- Pages live under a `[locale]` folder with `generateStaticParams` and `dynamicParams=false`.
- `next.config` rewrites `/` → `ar`, and `/ar/*` returns a 308 redirect to `/*`. This keeps compute off every page; Vercel has no Middle East region.
- **Day-one spike.** The fallback is next-intl's proxy with `localeDetection:false`.
- hreflang and the sitemap are generated from one source.

### Scene
Follows the playbook:
- WebCodecs engine with a `<video>` fallback, frame ring and walk.
- Splash gate on `/` and `/en` only, with the boot-script pattern `/^\/(en\/?)?$/`.
- **A JS-started gate** when someone navigates to home from inside the site, since the inline boot script only runs on full page loads.
- `history.scrollRestoration` scoped to the home page.
- Header prefetch off while the scene downloads.
- Media served from the same origin under `public/videos/<id>.r1/`, cached immutable.

### Performance
- First-load JS ≤ 180 KB gzipped.
- No GSAP or Lenis on inner pages.
- LCP ≤ 2.5 s and CLS ≤ 0.1 at p75.
- Speed Insights for real-user data.

### Accessibility (WCAG 2.2 AA)
- Skip intro.
- Focus never hidden by the sticky header.
- Targets ≥ 24 px.
- Splash marks the page `inert` and has a live-region status.
- Contrast checked on the brightest frame.
- Org chart in HTML.
- Tagged PDF.
- The Saudi Digital Government Authority (DGA) requirement still needs confirming.

### Security
- A static CSP set in `next.config`: `script-src 'self' 'unsafe-inline'`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`, `media-src 'self' blob:`.
- Spike SRI hashes to see whether `'unsafe-inline'` can be dropped.
- HSTS and nosniff.
- No third-party scripts.

### Form
- Server action, works without JS.
- zod validation.
- Spam protection: honeypot, minimum fill time, BotID, WAF rate limit.
- Email via Resend on the client's domain (SPF/DKIM) or their SMTP.
- Nothing stored, no CV uploads.

### SEO
- Organization / GeneralContractor JSON-LD.
- Metadata per page in Arabic and English.
- sitemap.xml with language alternates.
- OG images.

### Operations
- A CI check fails within 60 days of any licence expiry.
- Scheduled rebuilds.

### Tests
- The playbook's e2e list (§10.1), plus i18n/RTL parity, bidi values, form, wayfinding links and the in-app navigation gate.
- axe accessibility checks.
- Lighthouse budgets.
- The real-device scrub meter.

---

## 10. Phases and approval gates

| # | Phase | Gate |
|---|---|---|
| 0 | Plan approval and answers to the open questions | ⛔ |
| 1 | Brand kit: vector logo, type specimen (Readex test), tokens, glyphs, photo grade. Comps for Home + one service page + Quality, AR and EN, desktop and phone | ⛔ |
| 2 | Scene keyframes (cost approved first) → review → shot(s) → contact sheet | ⛔ |
| 3 | Build: routing spike, layout, all pages, i18n, content (Arabic first), form, SEO | — |
| 4 | Scene integration, splash gate, still tier | — |
| 5 | Skill reviews (review-animations, accessibility, core-web-vitals, audit-ai-design-slop, ux-heuristics, security-and-hardening, seo-audit), e2e tests, real-device meter | — |
| 6 | Deploy, domain, handover docs | ⛔ before go-live |

### Skills per phase
Sources are listed in `.claude/skills/SOURCES.md`.

| Phase | Skills |
|---|---|
| Concept | brainstorming, frontend-design, build-awwwards-quality-sites, information-architecture, site-architecture, better-typography |
| Build | scroll-scrubbed-visual-sequence, cinematic-gsap-lenis-motion-system, gsap-*, vercel-react-best-practices, arabic-rtl-best-practices (with care: its Next.js example checks `locale === 'he'`) |
| Copy | copywriting, humanizer, no-ai-slop |
| Review | review-animations, accessibility, better-accessibility, core-web-vitals, audit-ai-design-slop, no-ai-design-slop, ux-heuristics, web-design-guidelines, web-design-reviewer, security-and-hardening, seo-audit, ai-seo, playwright-best-practices |
