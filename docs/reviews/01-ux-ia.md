# Review 1: UX / IA (lenses: ux-heuristics, information-architecture, site-architecture, arabic-rtl-best-practices)

Verdict on draft v0: about 6/10. Proof-first and honest, but no wayfinding system, credentials too far down, and a scroll scene long enough to feel "stuck".

## Must
- One "Continue" block at the end of every page (a main next step plus one action) and breadcrumbs on all inner pages.
- A "Company facts" band right after the scene: legal name, CR, VAT, Monsha'at, MIM licence, HQ, founding year, GM, PDF button.
- Shorten the scene to about 200vh on desktop and 120–150vh on phones. Add a visible "Skip intro" link and a progress rail. The H1 and CTAs are real HTML at first paint; the gate holds only the video. No Lenis on reading pages.
- The profile PDF downloads directly. One pre-filled Contact form for prequalification documents.
- Write the AR nav labels (من نحن · خدماتنا · مشاريعنا · الجودة والتراخيص · دومو · تواصل معنا). Rename the nav item to "Quality & Credentials". Nav order: About · Services · Projects · Quality · Domo · Contact.
- Six divisions everywhere: Domo is the 6th service and keeps `/domo`.
- Renew or hide the expired National Address. Add a "last updated" date to the licences.
- Honest content for divisions with no projects listed (electrical, roads): standards, method, capability statement.
- Explain how the group fits together: PrimeGrid, Domo, DACTVIA (shared phone number).

## Should
- Sticky in-page nav on Service and Quality pages. Prev/next on services and case studies.
- Group projects by division instead of filtering (only 6 case studies).
- Governance section (board, audit committee, legal advisor); licence copies.
- Western digits site-wide; LTR-isolated CR/VAT/phone/kV values; Hijri dates next to Gregorian.
- Write out the full EN URL map; `x-default` = `/`; never auto-redirect by browser language.

## Could
- Merge the map into Projects. Glossary hints for MV/LV/kV. Show 404 links in both languages. Name a tenders contact.

## Scene specifics
- Overlay labels are non-interactive while the camera moves and link only in the hold; repeat them as a static list after the scene.
- Never mirror the footage or the map in RTL. The calm copy zone in the keyframes must work for both directions (bottom or centre).
