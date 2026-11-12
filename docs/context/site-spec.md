# Site spec — B.C Racing website (v1)

## Goals (in order)
1. Look like a serious, international-grade team — credibility with partners, media and the series.
2. Give fans in Myanmar and Thailand one official place to follow the team.
3. Showcase partners well (title partner YMC first) so future partners see the value.

There is **no enquiry form, contact form or partner sign-up in v1** (decided). Socials in the footer are the only outbound contact.

## Audiences
- Fans in Myanmar, the Myanmar diaspora in Thailand, Thai motorsport fans
- Current and prospective partners
- Media and series organizers

## Information architecture
Hub homepage that matches `docs/design/ui-reference.png`, plus separate pages. English only at launch, with English URLs at the root.

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Hero carousel → 2×2 feature tiles (The Team, Our Drivers, Racing Programme, Latest Stories) → Partners strip → Footer |
| `/team` | The Team | Who B.C Racing is, the "Myanmar's first" story, base, key people |
| `/drivers` | Our Drivers | Driver card(s): cut-out portrait, name, flag, car number, bio, socials |
| `/racing` | Racing Programme | Series (PTRS), the car and its spec, 2026 season recap, 2027 calendar |
| `/stories` | Latest Stories | Story list (newest first), empty state if no published stories |
| `/stories/[slug]` | Story | Single story from MDX |
| `/partners` | Partners | Title partner (YMC) feature, then partner tiers |
| `/404` | Not found | On-brand, links back home |
| `/styleguide` | Dev only | Tokens, type, components for visual review. Returns 404 in production; not in the sitemap. |

**Nav (desktop and mobile menu):** THE TEAM · OUR DRIVERS · RACING PROGRAMME · LATEST STORIES · PARTNERS. The logo links home. No search icon in v1 (decided: nothing to search yet). No language switch until a second locale goes live.

## Page content

### Home `/`
| Block | Content | Data source |
|---|---|---|
| Hero carousel | 1–4 slides, each: photo, headline (Syncopate 700), subline (Syncopate 400), circle CTA + label linking to a page. v1 slide 1: graded car crop, "B.C RACING" / tagline (TBC: "RACING IS OUR DNA" if confirmed, else "MYANMAR'S FIRST INTERNATIONAL RACING TEAM"), CTA "DISCOVER THE TEAM" → `/team`. Indicators hidden when there's only one slide. | `src/content/home.ts` |
| Feature tiles | 4 tiles in mockup order, each with title, one-line description (≤ 3 lines at 32 chars), image, link. Missing photos fall back to `PhotoPlaceholder` (see brand-design.md). | `src/content/home.ts` |
| Partners strip | "PARTNERS" + confirmed partner logos; works with 1 to 6 partners | `src/content/partners.ts` |

### The Team `/team`
Page hero band → team statement (TBC copy) → facts row (founded, base, series, car number: confirmed only) → people grid (TBC) → link onward to Our Drivers.

### Our Drivers `/drivers`
Page hero band → one driver feature per driver: cut-out on `--bc-bg`, name, Myanmar flag (small, inline), number, short bio, career highlights, socials. Layout supports more drivers later.

### Racing Programme `/racing`
Page hero band → series intro (PTRS: what it is, where it races) → car feature (big "96", car name, class, spec table) → 2026 season recap (results table by round: only real results) → 2027 calendar (TBC; hide until published).

### Latest Stories `/stories` and `/stories/[slug]`
- Stories are MDX files in `content/stories/` with frontmatter: `title`, `date` (ISO), `excerpt`, `cover` (path), `coverAlt`, `round` (optional), `circuit` (optional), `draft` (boolean).
- `draft: true` stories render in dev only.
- List page: story cards (cover, date + circuit micro-label, title, excerpt), newest first.
- Empty state when there are no published stories: short line + link to socials.
- Detail page: cover hero band, title, meta, body with styled prose (dark theme), back link, next/previous.
- The homepage "Latest Stories" tile uses the newest story's cover if one exists, otherwise a placeholder.

### Partners `/partners`
Page hero band → title partner feature (YMC logo large, one line on who they are: TBC copy) → other partner tiers (hidden if empty). No "become a partner" form in v1.

## Content model (`src/content/`)
Every fact that came from the team carries a status, so placeholders can never leak into production:

```ts
type Fact<T> =
  | { status: 'confirmed'; value: T; source?: string }
  | { status: 'observed'; value: T; source: string }   // seen in media, not yet confirmed
  | { status: 'tbc'; label: string };                  // unknown
```

- **Production build renders only `confirmed` facts.** `observed` and `tbc` are omitted, and their containers collapse gracefully.
- **Dev renders all three**, with a visible dashed badge (`OBSERVED` / `TBC: label`) so gaps are obvious.
- Files: `site.ts` (nav, socials, meta), `home.ts`, `team.ts`, `drivers.ts`, `car.ts`, `season.ts`, `partners.ts`. All UI copy lives in `src/content/en/` (or similar), so adding Burmese/Thai later is content-only.
- `docs/context/team.md` stays the human-readable source; the `.ts` data mirrors it. When one changes, update the other.

## Tech
- Next.js (App Router), TypeScript strict, Tailwind CSS, ESLint. Deployed on Vercel.
- All pages statically generated (SSG). No API routes or server actions needed in v1 (no forms).
- `next/font/google`: Syncopate (400, 700), Montserrat (400, 500), latin subset, `display: swap`.
- `next/image` for every image; originals processed by `scripts/process-images.mjs` (sharp) into `public/images/`.
- Icons: `lucide-react` (thin stroke, 1.5px).
- MDX: one maintained MDX approach for App Router (check current status before picking) + frontmatter parsing.
- Motion: CSS transitions + IntersectionObserver. No animation library unless asked.
- Later locales: add `/my` and `/th` with next-intl (`localePrefix: 'as-needed'`, so English stays at root). Not in v1.
- Analytics: Vercel Web Analytics (cookieless) — optional, add at deploy.
- No CMS.

## SEO & sharing
- Per-page `metadata` (title template "%s — B.C Racing", description), canonical URLs
- Open Graph / Twitter image 1200×630 (graded car crop + logo), favicon/app icons from the monogram
- `sitemap.ts`, `robots.ts`; JSON-LD `SportsTeam` on Home with confirmed fields only
- `lang="en"` on `<html>`

## Performance & accessibility budget
- LCP < 2.5s on mid-range mobile 4G; hero image `priority`, AVIF/WebP via next/image
- First-load JS < 150KB gzipped per route
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- WCAG 2.1 AA: contrast, focus visible (yellow ring), keyboard-operable carousel and menu, `prefers-reduced-motion`, alt text on every image, one `h1` per page

## Definition of done (v1)
See the launch checklist in `docs/plan.md`.
