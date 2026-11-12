# Decision log

Append-only. One row per decision: date · decision · why (and who). If a decision is reversed, add a new row that supersedes it and mark the old one **Superseded** — never delete rows.
Status: **Proposed** (waiting for Ronald) → **Decided** / **Superseded**. Claude Code may add **Proposed** rows; only Ronald turns them into **Decided**.

| Date | Decision | Why / who | Status |
|---|---|---|---|
| 2026-11-12 | Project memory system: `CLAUDE.md` (instructions) + `docs/context/` (facts & specs) + `docs/memory/` (decisions & progress) | Every session starts from the same source of truth; nothing lives only in chat | Decided |
| 2026-11-12 | Design direction: Ferrari-style restraint — near-monochrome, full-bleed photography, one accent | Ronald's brief: clean, minimal, global motorsport brand feel | Decided |
| 2026-11-12 | B.C Yellow `#F9C318` is the single accent; never yellow text on light backgrounds | Sampled from logo; fails contrast on white (1.6:1) | Superseded (yellow = logo only, see below) |
| 2026-11-12 | Stack: Next.js App Router + TypeScript + Tailwind + Vercel, content in typed data files, no CMS in v1 | Ronald's usual stack; no CMS needed yet. Default — Ronald can override | Decided |
| 2026-11-12 | Fonts: Archivo Expanded (display) + Inter (body) | Echoed the logo wordmark | Superseded (Syncopate + Montserrat) |
| 2026-11-12 | Single-page landing with anchor nav | Fast to ship | Superseded (hub + separate pages) |
| 2026-11-12 | EN at launch, routes structured for `/my` and `/th` | Bilingual audience without delaying launch | Superseded (English first, see below) |
| 2026-11-12 | Primary conversion = partner/sponsor enquiry | Sponsorship funds the team | Superseded (no enquiry path in v1) |
| 2026-11-12 | Crop royal tribute billboard out of all uses of `car.JPG` | Legal/cultural requirement in Thailand | Decided |
| 2026-11-12 | Design system follows Ronald's UI mockup `docs/design/ui-reference.png`: same fonts, colors, style and color usage | Ronald supplied it as the approved reference | Decided |
| 2026-11-12 | Fonts: Syncopate (700 display / 400 nav & labels, uppercase only) + Montserrat (body) + Noto Sans Myanmar / Thai later | Closest free matches to the mockup, chosen by rendering candidates against it | Decided |
| 2026-11-12 | Whole site on near-black (`#0A0A0A` / `#121213` / `#070807`); no light sections | Mockup is fully dark, Partners strip and footer included | Decided |
| 2026-11-12 | Yellow `#F9C318` only for logo + "B.C RACING" wordmark + focus ring; all UI chrome white/grey (circle outline arrow buttons) | Mockup's color usage; yellow elsewhere comes from photography | Decided |
| 2026-11-12 | Photography graded dark and cinematic with a left scrim; mockup's car/people/partner logos are placeholders, not content | Real car photo is bright daytime with Voltronic livery; mockup imagery is AI | Decided |
| 2026-11-12 | **Structure: hub homepage + separate pages** — `/`, `/team`, `/drivers`, `/racing`, `/stories`, `/stories/[slug]`, `/partners` | Ronald — matches the mockup | Decided |
| 2026-11-12 | **English first**, English URLs at root; Burmese/Thai later via next-intl (`localePrefix: 'as-needed'`); all copy kept in content files now | Ronald | Decided |
| 2026-11-12 | **Stories = MDX files in the repo** (`content/stories/`), `draft` flag, no CMS | Ronald | Decided |
| 2026-11-12 | **No enquiry path in v1** — no contact/partner form, no mailto CTA | Ronald | Decided |
| 2026-11-12 | Mockup's search icon left out of v1 | Claude — 5 pages, nothing to search yet; easy to add later. Ronald can override | Decided |
| 2026-11-12 | All pages statically generated; no API routes or server actions in v1 | Follows from no forms | Decided |
| 2026-11-12 | Fact status model (`confirmed` / `observed` / `tbc`): production renders confirmed only; dev shows badges | Placeholders and unconfirmed facts can never leak to production | Decided |
| 2026-11-12 | `car.JPG` forbidden zone: nothing above y = 460px; three verified safe crops in `assets.md` | Billboard bottom edge measured at y ≈ 412px | Decided |
| 2026-11-12 | Pre-approved dependencies: see `docs/plan.md` → "Dependencies". Anything else needs Ronald's OK | Keep the bundle small and the stack predictable | Decided |
| 2026-11-12 | Claude Code setup: `CLAUDE.md` imports progress + decisions; skills `/ui-check` and `/wrap-session`; `.claude/settings.json` permissions | Consistent sessions, visual QA against the mockup, memory kept current | Decided |
| 2026-11-12 | Keep the Next 16.4 scaffold defaults `cacheComponents` + `partialPrefetching`; Tailwind wired through `@tailwindcss/turbopack` (the scaffold's loader) instead of the PostCSS plugin | Claude — current create-next-app output; build is fully static with them on | Decided |
| 2026-11-12 | `agentRules: false` + `devIndicators: false` in `next.config.ts`; no `AGENTS.md` | Claude — `CLAUDE.md` is our single agent file; dev badge would pollute `/ui-check` screenshots | Decided |
| 2026-11-12 | `npm run images` not added in Phase 0; added with `process-images.mjs` in Phase 2, after Ronald supplies/approves the assets | Ronald asked to be asked for image and media assets | Decided |
| 2026-11-12 | Type scale is fluid: `clamp()` from the mobile value at 375px to the desktop value at 1440px; type roles are single utilities (`type-display`, `type-title`, `type-label`…) | Claude — brand doc gives two sizes per role; one class per role keeps family/weight/tracking/case together | Decided |
| 2026-11-12 | Tailwind's default color palette removed (`--color-*: initial`); only `bc-*` colors exist as utilities | Claude — off-brand colors can't slip in | Decided |
| 2026-11-12 | `PhotoPlaceholder` uses a typeset "BC" outline in Syncopate, stroke at 4% white, until the real monogram is cut in Phase 2 (with Ronald's OK on the logo asset) | Claude — brand doc says `--bc-seam` stroke at "about 4% visible", but `#141414` on `#121213` is invisible; went with the 4% intent | Decided |
| 2026-11-12 | Text selection: `--bc-text` background with `--bc-bg` text | Claude — keeps yellow to its three uses | Decided |
| 2026-11-12 | OG base image built from `car-hero-wide` (anchored right) instead of `car-tile` | Claude — in `car-tile` the car sits left of centre, so the logo landed on it; the wide crop leaves clear space on the left. Still a verified safe crop. Fix `assets.md`/`plan.md` if approved | Proposed |
| 2026-11-12 | Generated `public/images/` is committed (≈2 MB), not built on Vercel | Claude — deploys don't depend on `media/` or sharp; `npm run images` reproduces it exactly | Proposed |
| 2026-11-12 | Photo grade: exposure 0.56, gamma 1.38, saturation 0.72, warm 0.08, vignette 0.55, black floor lifted to `#0A0A0A` | Claude — tuned side by side with the mockup hero; text zone behind scrim averages `#1E1E1E` | Proposed |
| 2026-11-12 | Header 72px at every width (logo 48px mobile / 52px desktop), not 64px on mobile | Claude — mockup's mobile header measures ~74px with a ~55px logo; mockup wins. `brand-design.md` → Header needs the same fix if approved | Proposed |
| 2026-11-12 | Desktop nav from 1280px (`xl`); hamburger menu below. Footer goes to one row at `xl` | Claude — five Syncopate labels + logo need ~1170px; at 1024 they'd collide | Proposed |
| 2026-11-12 | Social icons: line YouTube/Instagram/Facebook SVGs in lucide's style (paths from lucide's former brand set, ISC) in `SocialIcon.tsx` | Claude — lucide-react 1.x removed brand icons; keeps "one icon family" look without a new dependency. Only render once accounts are confirmed | Proposed |
| 2026-11-12 | Mobile menu is a native modal `<dialog>` + explicit Tab wrap + scroll lock; skip-to-content link in the layout | Claude — native focus management, Esc, inert background; WCAG 2.4.1 bypass blocks | Proposed |
| 2026-11-12 | Footer © year inlined at build (`env.BUILD_YEAR` in `next.config.ts`) | Claude — `new Date()` in render forces Cache Components to revalidate every 15 min; this keeps every route fully static | Proposed |
| 2026-11-12 | Hero proportions follow the mockup: ~3.3:1 desktop (lg), 2:1 tablet, 15:17 mobile with photo on top fading into `--bc-bg` (bottom scrim); min height 416px from md | Claude — mockup hero measures 3.27:1 / ~425px tall on mobile; doc said 21:9 / 1:1. Fix `brand-design.md` → Hero if approved | Proposed |
| 2026-11-12 | `--bc-scrim` strengthened to .90 / .75 @45% / 0 @80% (was .88 / .55 @40% / 0 @70%) | Claude — measured: old values left white banners behind the hero headline (2.6:1) and tile copy (≤3:1); now body copy ≥ 4.4:1 at the single worst pixel. Meets the doc's own "#3A3A3A behind text" rule | Proposed |
| 2026-11-12 | Feature tiles: equal 300px rows desktop, 112px rows mobile; text inset = page gutter, left column aligned to the 1440 container on wide screens | Claude — mockup rows are uneven (AI artefact), average ≈ 300; mobile rows 95–130px | Proposed |
| 2026-11-12 | Tile descriptions (new copy, ≤ 1 line of fact each): "Myanmar's first international professional racing team." / "The drivers who represent B.C Racing on track." / "Our season in Thailand's circuit racing series." / "Race reports and news from the team." | Claude — only confirmed facts; mockup copy was placeholder. Ronald to approve or rewrite | Proposed |
| 2026-11-12 | Hero subline shows the confirmed positioning ("Myanmar's first international racing team") until the tagline is confirmed | Claude — per site-spec fallback | Proposed |
| 2026-11-12 | Partner logos gated on written approval (`logoApproval` fact): until then production shows the partner name in text (YMC) | Claude — team.md lists "written OK to display their logo" as TBC | Proposed |
| 2026-11-12 | Driver cut-out used on the Our Drivers tile (no name shown) | Claude — team-supplied photo; the name stays `observed` until confirmed. Ronald to confirm the photo can be shown | Proposed |
| 2026-11-12 | Carousel gets a pause/play button; Montserrat not preloaded | Claude — WCAG 2.2.2 for 6s autoplay; body font was competing with the hero image for LCP | Proposed |
| 2026-11-12 | New media from Ronald: `team.JPG` → The Team tile + `/team` hero (crops start below the garage nameplate showing the driver's name); `story.JPG` → Latest Stories tile (centre crop excludes both clusters of circular seals/emblems in the banner row) | Claude — Ronald supplied them for those slots; seals may be official/royal emblems, so cropped out to be safe. `assets.md` needs these crops added if approved | Proposed |
| 2026-11-12 | Inner pages gate whole sections on facts: driver feature needs a confirmed name (else empty state); series/car/results/calendar need PTRS + car confirmation; production `/racing` shows only the confirmed "competing in…" line | Claude — CLAUDE.md: production renders confirmed only; sections collapse rather than show gaps | Proposed |
| 2026-11-12 | `type-statement` (Montserrat 500, 22 → 36px) for long intro sentences; `type-numeral` (Syncopate 700, 80 → 144px) for the car number | Claude — brand rule: Syncopate never for paragraphs; spec asks for a big "96" | Proposed |
| 2026-11-12 | Tablet tiles (768–1023) get an extra 25% `--bc-bg` wash over the photo | Claude — narrow tiles push copy past the scrim's fade; measured body copy ≥ 5.4:1 with it | Proposed |
| 2026-11-12 | Hand-made static assets live outside `public/images/` (e.g. `public/flags/mm.svg`) | Claude — `npm run images` regenerates `public/images/` from scratch | Proposed |
| 2026-11-12 | Homepage tiles: Our Drivers leads as a full-width feature tile with room for the portrait; The Team, Racing Programme, Latest Stories follow (3 across from lg) | Ronald — prioritise drivers, show the driver photo properly. Departs from the mockup's 2×2 | Decided |
| 2026-11-12 | Confirmed facts shown as small labels: "International debut since 2016" (drivers tile + `/drivers`), "Only Myanmar professional international racing team with FIA certified drivers" (team tile + `/team`) | Ronald, 2026-11-12; recorded in `team.md` → Confirmed | Decided |
