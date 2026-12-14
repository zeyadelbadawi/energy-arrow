# UX audit — Energy Arrow website

Production build (`next build` + `next start`) on `localhost:3100`, Playwright Chromium. Desktop at 1440×900, phone as Pixel 7 (412 wide, 4× CPU throttle and slow 4G for performance). Interaction log: [`ux-audit-manifest.txt`](ux-audit-manifest.txt).

```
═══════════════════════════════════════════════════════════
VERDICT: Conditional Pass (build) — launch blocked on F9 until production mail is verified

Persona: ministry procurement reviewer, first visit; desktop, then phone between meetings
Surfaces audited: 17 / 17 routes (12 desktop, 5 phone; all 16 page templates covered)
Interaction Manifest: complete (106 entries)

Hard Gates: console errors 0, warnings 0, network 5xx 0, 403/404 0, layout-collapse 0,
            axe Critical 0, axe Serious 0   (no allowlist used)
Performance (phone, 4× CPU, slow 4G): /       LCP 1.86s / CLS 0.001 / INP 152ms
                                      /about  LCP 1.36s / CLS 0.000 / INP 144ms
            thresholds 4.0s / 0.25 / 500ms

Findings (after fixes): Critical 0   High 0 open (5 fixed)   Medium 1 open (3 fixed)   Low 0 open (2 fixed)

Self-critique pass (sub-agent): Drafted: 12  Kept: 10  Generic: 1  Duplicate: 1

Time: final scripted pass 3.0 min (106 entries, median gap 0.81s, 35 screenshots, 23 console reads).
      This pass is a replay of a walkthrough built and refined over three earlier runs in the same
      session, plus manual screenshot review of every page at 390 and 1440. A single run alone is
      under the 5-minute bar, so read it as the verification run, not the whole audit.

TOP 5 (impact × ease):
  1. F9  Verify production mail — the one thing that can silently lose a ministry enquiry.
  2. F2  Card class collision — fixed; it had turned the /projects and /domo grids unreadable.
  3. F3  Tables reachable by keyboard and named — fixed; the schedule is the page a reviewer reads.
  4. F1  Logo link name — fixed; it was the only serious axe failure on every page.
  5. F10 Schedule as stacked cards on phone — fixed; the last friction for a reviewer on a phone.
═══════════════════════════════════════════════════════════
```

## Threads walked (as the persona)

| Thread | What was done | Result |
|---|---|---|
| T1 Who is this company? | Land on `/`, use the skip link past the scroll scene, read the CR number, open the profile PDF | Skip lands on the facts block; PDF returns 200 `application/pdf` |
| T2 Can they do water work? | Header → Services → Water & sewerage → related project → Back | Back restores the page; 0 elements left hidden by the reveal system |
| T3 Ask for prequalification documents | CTA → contact form with subject preselected; send empty; type real-flavour data (Arabic name with apostrophe and hyphen, em dash, `<script>` canary); send | Inline alert with focus moved to it; canary rendered as text; send shows the mail fallback (no key locally) |
| T4 Read it in English | Switch language on a service page and back | Path kept, `dir` flips ltr ⇄ rtl |
| Phone | Menu open (focus inside) → Projects → project → menu → Escape (focus back on toggle); form with `tel`/`email` keyboards | All pass |
| Keyboard | Tab ×12 from the top of `/about` | Logical order, visible focus ring on every stop |
| Widths | 1920 / 1280 / 1024 / 768 / 375 on home, about, a project, contact | No horizontal overflow anywhere |

Thread verdict, as the persona: each one ended clearly (a PDF, a project page, an alert or a confirmation). The site is worth coming back to. The one change that would have made it twice as easy, a phone layout for the project schedule (F10), is now in.

## Findings

### Fixed in this session

**F1 — High — Interaction — logo link name did not match its text (every page)**
- Reproduce: open any page and run axe.
- Observed: `label-content-name-mismatch` (serious). The link's `aria-label` «سهم الطاقة Energy Arrow، الرئيسية» did not contain the visible text of its two stacked spans.
- Patch: removed the `aria-label` and added `<span className="sr-only">، الرئيسية</span>` inside the link (`src/components/Header.tsx`).
- Re-walk: 0 violations on all 17 routes.

**F2 — High — Visual — regression: `/projects` and `/domo` cards unreadable**
- Reproduce: open `/projects` and run axe.
- Observed: `color-contrast` ×12 on `/projects` and ×6 on `/domo`. The new home card class `.proj-card` collided with the existing `.proj-card`, so those grids turned navy with muted grey text.
- Patch: renamed the home card to `.home-proj` (`src/app/globals.css`, `src/app/[lang]/page.tsx`).
- Re-walk: 0 violations; screenshots of both pages checked.

**F3 — High — Interaction — project tables not reachable by keyboard, unnamed (merged with F8)**
- Reproduce: on a phone, Tab through `/projects` and try to scroll the schedule table sideways.
- Observed: `scrollable-region-focusable` (serious). After a first fix, `landmark-unique` ×2 appeared because each region reused its section's heading as its name.
- Patch: both wrappers got `role="region"`, `tabIndex={0}` and their own name, «… — جدول قابل للتمرير» / "… — scrollable table" (`src/app/[lang]/projects/page.tsx`).

**F4 — High — Feedback — console warnings on every page: unused font preloads**
- Observed: two Readex Pro `woff2` files preloaded on every route and never used.
- Cause: `src/app/global-not-found.tsx` built a second Readex Pro instance (without the HEXP axis), and its preloads leaked into every route.
- Patch: one shared instance in `src/lib/fonts.ts`, imported by both root layouts.
- Re-walk: 0 warnings across 13 routes.

**F5 — High — Feedback — console warning: preloaded image not used (`/services`, `/en/projects`)**
- Patch: removed `priority` from below-the-fold list photos. The page-head cover stays the LCP image and keeps its priority.

**F6 — Medium — home page had no H1 in the accessibility tree**
- Cause: `.scene-copy` got `visibility: hidden` once the scroll scene moved past it.
- Patch: the opacity fade stays. Only links and buttons in the faded copy are hidden, and the block gets `pointer-events: none`.
- Check: `e2e/scene.spec.ts` still passes.

**F7 — Medium — duplicate landmark name on service pages**
- Cause: the prev/next nav shared the footer's label «الأقسام».
- Patch: renamed it to «القسم السابق والتالي» / "Previous and next division".

**F10 — Low — the project schedule scrolled sideways on phone**
- Observed: at 412px the client and year columns sat off-screen behind a horizontal scroll (the restaurant chains table too).
- Patch: below 40rem both tables render as stacked cards: number, project name and arrow, then location, sector, client and year as label/value rows. The whole card is the tap target, and keyboard focus outlines the card. The table is unchanged from 40rem up (`src/app/[lang]/projects/page.tsx`, `.sched-*` in `globals.css`).
- Re-walk: tap on the card body opens the project; no horizontal overflow at 375 and 412; axe 0 violations on `/projects` and `/en/projects`, phone and desktop.

**F11 — Low — breadcrumb tap target on phone was 24px tall**
- Patch: `.crumbs a { padding-block: .6rem; margin-block: -.6rem }`. The target is now 43px tall and the layout doesn't move.

### Open

**F9 — Medium (launch blocker) — production mail not verified**
- Surface: `/contact` on desktop and phone.
- Reproduce: submit a valid enquiry on the deployed site.
- Observed locally: «تعذّر إرسال الطلب الآن. راسلنا مباشرة على info@energy-arrow.com». The code takes this path whenever `RESEND_API_KEY` is missing or Resend rejects the send.
- Expected: «وصلنا طلبك. شكرًا لك.»
- Location: `src/app/[lang]/contact/actions.ts:35–58`.
- Patch:
  1. Set `RESEND_API_KEY`, `CONTACT_FROM` and `CONTACT_TO` in Vercel → Production.
  2. Verify `energy-arrow.com` as a sending domain in Resend.
  3. Send one real enquiry on the live URL and confirm it reaches info@.

## Scenario battery

| Scenario | Status |
|---|---|
| 1 First contact | Run (T1–T4) |
| 2 Interrupted workflow | Partly: Back/forward restores pages and reveals; a form refresh mid-entry was not tested (no saved drafts by design) |
| 3 Wrong turn recovery | Run: Back from a project to its division, 1 step |
| 4 Returning user | Not applicable (no account or state) |
| 5 Keyboard only | Run: tab order, skip link, menu Escape returns focus |
| 6 Heavy data | Not applicable (fixed content) |
| 7 Destructive confidence | Not applicable (only action is sending an enquiry) |
| 8 Second user / role | Not applicable (public site) |
| 9 Lifecycle | Not applicable |
| 10 Round-trip integrity | Run (T2) |
| 11 Data seasoning | Not applicable |
| Reduced motion | Run: `e2e/motion.spec.ts`; no element is hidden, still frame instead of video |
| Real-flavour data | Run (T3) |

## Motion and performance (the owner's hard requirement)

- **Section reveals** are an IntersectionObserver plus CSS transitions on `opacity` and `translate` only. That work runs on the compositor, so it adds no main-thread work while scrolling.
- **GSAP** loads lazily on idle, and only on pages that use it: the steps rail, the counters, and on desktop the map drawing and head parallax.
- **The chains marquee was removed.** Measured: about 240 paints in 2 seconds idle with it, 0 without.
- **CLS** is 0.000–0.002 on every page with motion running. `e2e/motion.spec.ts` keeps it under 0.02.
- **Phone, 4× CPU:** LCP 1.4–1.9s and INP 144–152ms, close to the motion-off baseline.

## Perfection roadmap

- **Quick wins (24–48h):** F9 mail verification.
- **Structural (1–2 weeks):** replace placeholder project data with the real schedule and fill the certificates page when the documents arrive.
- **Advanced polish (post-launch):** real project photography in place of generated covers where the company has it; field data from Vercel Speed Insights to confirm the lab numbers.

## Hold this in your hands

It feels like a well-bound tender document rather than a brochure. The navy and the engineering-drawing grid say "we draw before we dig". The motion, now that it is quiet and quick, reads as pages settling into place, not as a show. A procurement officer can find the CR number, a project and a way to ask for documents within three clicks on either screen size, and nothing on the page fights them. What still weakens the grip is outside the code: placeholder projects and an empty certificates page are exactly what this persona opens first. And a contact form that has never been proven on the live domain is the one thing that could turn a good impression into a lost lead.
