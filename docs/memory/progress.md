# Progress

Updated at the end of every session (`/wrap-session`). Keep it under one screen; roll old entries into "History" as one-liners.

**Last updated:** 2026-11-12
**Current phase:** Phase 7 done → Phase 8 (Deploy) next, **ask Ronald first**. Phases are defined in `docs/plan.md`.

## Done
- Phases 0–7: scaffold + tooling, tokens/primitives/styleguide, image + video pipeline, header/menu/footer, homepage, inner pages, MDX stories, SEO/perf/a11y
- All routes static (`ensureStatic = "navigation"`); unknown/draft story slugs return a real 404
- Lighthouse mobile (slow 4G): Perf 94–100 · A11y 100 · BP 100 · SEO 100; LCP 0.8–3.0s (mid-range 4G: 0.5–1.2s); CLS 0
- Ronald's live edits: drivers-first tiles + nav, hero video, simpler hero, transparent mobile header, PTRS/FIA logos, confirmed facts (driver name, PTRS, FIA line, debut 2016)

## In progress
- Nothing open in code. ~35 **Proposed** rows in `decisions.md` waiting for Ronald.

## Next
1. Ronald: approve Proposed decisions; OK to update `brand-design.md` (hero, scrim, header) and `assets.md` (new crops, video)
2. Phase 8 — Vercel preview deploy (ask first); set `SITE_URL` once the domain is known
3. Content for launch: real stories, tagline, socials

## Blockers / waiting on (from the team)
- Facts: driver bio/highlights/nationality line/number, car class + spec, 2026 results, 2027 calendar, founding year/base/people, socials, tagline; co-driver ("M. Wisawachit" seen in footage)?
- Permissions: written OK to display YMC, FIA and PTRS logos
- Assets: original hero video (1080p+), logo SVG, YMC reverse logo, photos for `/drivers` and `/partners` heroes
- Domain name

## History
- 2026-11-12 — Planning sessions in claude.ai: instructions/context/memory set up; design system aligned to the mockup; plan finalised for handoff.
- 2026-11-12 — Claude Code session: Phases 0–7 built and verified; many layout/content changes requested live by Ronald.
- 2026-11-12 — Codex: removed landing Journey summary stats; rebuilt `/racing` around the upcoming Thailand circuit/drift and Myanmar YMC programme. Lint/types and UI review at 375/768/1280/1920 pass; production build currently blocked by a local Turbopack port-binding restriction.
- 2026-11-16 — Planned a separate 3D experience integration with explicit return navigation; no application changes. Await the actual viewer URL/repository and other-team edit access before implementation.
