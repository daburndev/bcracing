# B.C Racing — Official Website

The official website for **B.C Racing**, Myanmar's first international professional racing team, competing in Thailand's PT Maxnitron Racing Series (PTRS).
v1: a hub homepage plus separate pages (The Team, Our Drivers, Racing Programme, Latest Stories, Partners), English only, dark and cinematic, matching the approved mockup.
Owner: Ronald — full-stack dev; be direct, skip basics.

## Memory (auto-loaded — keep current)
@docs/memory/progress.md
@docs/memory/decisions.md

## Read when relevant
- `docs/plan.md` — phases, tasks, acceptance criteria, dependencies, launch checklist. **Work only on the current phase.**
- `docs/context/site-spec.md` — pages, content model, tech, SEO, budgets
- `docs/context/brand-design.md` — tokens, type, components, photography, motion (read before any UI work)
- `docs/context/team.md` — facts with Confirmed / Observed / TBC status
- `docs/context/assets.md` — media, safe crops, processing, image rules
- `docs/design/ui-reference.png` — the approved look (desktop + mobile). Look at it before any UI work.
- `docs/game/plan.md` — v1.1 web mini game ("Race at Buriram"): spec, phases G0–G5, asset/licensing rules. Read before any work under `/play` or `src/game/`.

## Commands
- `npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck`
- `npm run images` — regenerate `public/images/` from `media/` (never edit originals)
- `npm run shots -- <route>` — screenshots at 375/768/1280/1920 into `.shots/`
- `/ui-check <route>` — visual QA against the mockup and brand rules
- `/wrap-session` — update progress, decisions and facts at the end of a session
(Phase 0 creates the npm scripts. The skills live in `.claude/skills/`; if a `claude-setup/` folder still exists, install it first: see Phase 0 step 0 in `docs/plan.md`.)

## Stack
Next.js App Router · TypeScript strict · Tailwind CSS · Vercel. Static generation for every page, no API routes in v1.
`next/font/google` (Syncopate, Montserrat) · `next/image` for every image · `lucide-react` icons · MDX stories in `content/stories/`.
Content and copy live in `src/content/` — components never hard-code facts, copy or partner lists.
Next 16 differs from older training data: check the bundled docs in `node_modules/next/dist/docs/` before using an API, and heed deprecations. `agentRules: false` in `next.config.ts` stops `next dev` from generating `AGENTS.md`.
Only the dependencies listed in `docs/plan.md` → Dependencies; ask before adding anything else. Check current versions when installing.

## Design rules (non-negotiable)
- **Match `docs/design/ui-reference.png`.** Specs in `docs/context/brand-design.md`. If they conflict, the mockup wins: then fix the doc.
- **All dark:** `#0A0A0A` page/header, `#121213` raised band, `#070807` footer. White `#F8F8F8` and grey `#C4C4C4` text. No light sections.
- **Yellow `#F9C318` only for the logo, the "B.C RACING" footer wordmark and the keyboard focus ring.** Never for buttons, links, headings, icons, dividers or backgrounds.
- UI chrome is white: circle outline arrow buttons, white nav, white/grey indicators, `#484848` hairlines.
- Type: **Syncopate** 700/400, uppercase only (display, nav, labels) + **Montserrat** 400/500 (body).
- Full-bleed, dark-graded photography with a left scrim; edge-to-edge tiles with 1–2px seams.
- Sharp corners (only the circle buttons are round), no shadows, no gradients except photo scrims, no emoji, no racing clichés.
- Slow, subtle motion; respect `prefers-reduced-motion`. Mobile-first: every view must look intentional at 375px.

## Content & accuracy rules
- Facts use the `Fact` status model (`confirmed` / `observed` / `tbc`). **Production renders `confirmed` only**; dev shows badges for the rest. Never invent results, stats, quotes, dates, people or partners.
- Keep `src/content/*.ts` and `docs/context/team.md` in sync.
- Missing photo → `PhotoPlaceholder`. Never use the mockup's images or partner logos (they're AI placeholders), stock photos or AI images.
- **`media/car.JPG` has a royal tribute billboard. Nothing above y = 460px of the original may appear anywhere**, OG images included. Use only the safe crops in `assets.md`; never mask, blur or overlay it.
- Never use Ferrari's or any other brand's logos, colors, fonts, photos or copy. Partner logos: confirmed partners only.

## v1 scope guardrails
Not in v1, don't build: contact or partner forms, mailto CTAs, search, language switch / other locales, CMS, merch, auth.

## Quality bar (before saying something is done)
- `build`, `lint` and `typecheck` pass with zero errors
- `/ui-check` run on every route you touched, issues fixed
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- WCAG 2.1 AA: contrast, visible focus, keyboard-operable menu and carousel, alt text, one `h1` per page

## Memory upkeep
- New decision → add a row to `docs/memory/decisions.md` (Claude adds **Proposed**; Ronald decides).
- End of session → `/wrap-session` (updates `progress.md`; keeps it under one screen).
- Fact confirmed by Ronald → move it to Confirmed in `team.md` (with source) and update `src/content`.

## Working style
- One phase at a time; stop at the end of each phase for review with screenshots.
- Small commits per task with clear messages. **Never push or deploy without asking, and never delete or overwrite anything in `media/`, `docs/` or `.claude/` without asking.**
- When unsure, follow mockup → brand-design.md → site-spec.md, and log the call.
