# Installed skills: sources

Installed with the Skills CLI (`npx skills add <owner/repo@skill> -y -a claude-code`), 2026-12-13.
Exact commits and hashes are in `/skills-lock.json` (restore with `npx skills install`).
Licence: "repo" = no licence field in SKILL.md; check the source repo before redistributing.

| Skill | Source repo | Commit | Licence | Phase / use |
|---|---|---|---|---|
| find-skills | vercel-labs/skills | d6a9216 | repo (MIT per directory) | Discovery |
| brainstorming | obra/superpowers | 522986d | repo | Concept. Its `scripts/` run a local preview server only |
| frontend-design | anthropics/skills | c82f95b | LICENSE.txt | Concept, design direction |
| build-awwwards-quality-sites | mengto/skills | f83641b | repo | Art direction, motion-led site bar |
| design-taste-frontend | leonxlnx/taste-skill | 952435f | repo | Reviewer lens only. Declares a Stop hook (`scripts/gate.mjs`), and its house rules (no register numbers, no dark pages for non-tech) conflict with this brief, so don't load it as the build system |
| impeccable | pbakaus/impeccable | 6a5c946 | repo | Critique / polish guidance. Its CLI downloads a binary from GitHub releases: don't run it without approval |
| information-architecture | julianoczkowski/designer-skills | c259656 | repo | IA / sitemap |
| site-architecture | coreyhaines31/marketingskills | 64d38bd | repo | Sitemap, URLs, internal linking |
| better-typography | jakubkrehel/skills | f8457b0 | repo | Type scale and settings |
| scroll-scrubbed-visual-sequence | mengto/skills | f83641b | repo | Scroll stage pattern |
| cinematic-gsap-lenis-motion-system | mengto/skills | f83641b | repo | GSAP + ScrollTrigger + Lenis as one system |
| gsap-core / -scrolltrigger / -timeline / -performance / -plugins / -react | greensock/gsap-skills | aed9cfd | MIT | Official GSAP guidance |
| animation-vocabulary, review-animations | emilkowalski/skills | 8660ace | repo | Motion language; review motion before shipping |
| web-design-guidelines | vercel-labs/agent-skills | 18e8440 | repo | UI review (fetches the guideline file from GitHub at a pinned SHA) |
| vercel-react-best-practices | vercel-labs/agent-skills | 18e8440 | MIT | React / Next.js performance |
| web-design-reviewer | github/awesome-copilot | 661f6a7 | repo | Visual review in a browser |
| ux-heuristics | wondelai/skills | 436074a | MIT | Usability review |
| accessibility | addyosmani/web-quality-skills | afa8da9 | MIT | WCAG 2.2 audit |
| core-web-vitals | addyosmani/web-quality-skills | afa8da9 | MIT | LCP / CLS / INP |
| better-accessibility | jakubkrehel/skills | f8457b0 | repo | Accessibility patterns |
| security-and-hardening | addyosmani/agent-skills | 57d90c8 | repo | CSP, forms, inline scripts |
| audit-ai-design-slop, no-ai-design-slop | mengto/skills | f83641b | repo | Anti-generic design gate / audit |
| copywriting | coreyhaines31/marketingskills | 64d38bd | repo | Copy |
| seo-audit, ai-seo | coreyhaines31/marketingskills | 64d38bd | repo | SEO, AI-search readiness |
| humanizer | blader/humanizer | a7d8ee0 | MIT | Copy that doesn't read as generated |
| no-ai-slop | petergyang/no-ai-slop | 000650b | repo | Writing quality gate |
| arabic-rtl-best-practices | almubarmij/arabic-ai-skills | 08d3b9d | MIT | RTL. Low install count (~110); read and judged sound, but cross-check against MDN |
| playwright-best-practices | currents-dev/playwright-best-practices-skill | 0b75b58 | MIT | e2e tests |
| animation-systems | mengto/skills | f83641b | repo | Motion goals, tokens, choreography per page (added 2026-12-14; `demo/` folder removed) |
| motion-system | owl-listener/designer-skills | 42241ae | repo | Motion tokens: durations, easing, reduced motion (added 2026-12-14) |
| vercel-react-view-transitions | vercel-labs/agent-skills | 18e8440 | repo | Page transitions with React `<ViewTransition>` (linked from the Next.js 16 view-transitions guide; added 2026-12-14) |

Rejected during vetting: install-count outliers from `*.surge.sh` sources, mass-forked "superpowers" copies, and a "playwright-stealth" skill (not relevant, suspicious counts). `coreyhaines31/marketingskills@schema-markup` is no longer in that repo, so structured data is covered by `seo-audit`.
