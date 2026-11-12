# Brand & design system — B.C Racing

**Visual reference:** `docs/design/ui-reference.png` (Ronald's approved UI mockup, desktop + mobile). When this doc and the mockup disagree, the mockup wins — then fix this doc.

## Direction
Dark, cinematic, quiet confidence — in the spirit of Ferrari-style motorsport sites. The whole site lives on near-black. Photography carries the emotion and the color; the interface is only white, greys and the B.C logo. Wide geometric type, generous space, sharp edges.

We borrow principles only — never another brand's logos, marks, fonts, photos or copy.

## Color usage (the rule that matters most)
| Where | What color | Share of screen |
|---|---|---|
| Surfaces (header, page, bands, footer) | Near-black neutrals | ~90% with photography |
| Text, icons, buttons, arrows, indicators, nav | White and greys | all UI chrome |
| **B.C Yellow** | **Logo and "B.C RACING" wordmark only** (header, footer) + keyboard focus ring | tiny |
| Photography | Can contain yellow (team kit, livery, logo on apparel) | — |

- **Yellow is never used for buttons, links, headings, backgrounds, icons or dividers.** That restraint is what makes the mockup look premium. The yellow you see in the mockup apart from the logo is inside the photos.
- **No light sections.** Every section is dark, including Partners and the footer.
- No other accent colors in the UI. Red only ever appears inside photos (kerbs).

## Color tokens
Sampled from the mockup; yellow from the logo source file.

| Token | Hex | Use | Contrast on `--bg` |
|---|---|---|---|
| `--bc-bg` | `#0A0A0A` | Page and header background | — |
| `--bc-bg-deep` | `#070807` | Footer | — |
| `--bc-surface` | `#121213` | Raised band (Partners strip) | — |
| `--bc-seam` | `#141414` | 1–2px seams between image tiles | — |
| `--bc-line` | `#484848` | Hairline dividers (decorative only) | 2.2:1 |
| `--bc-grey-500` | `#626260` | Inactive carousel indicators, disabled UI | 3.2:1 (UI only, not text) |
| `--bc-grey-400` | `#8C8C8C` | Small meta text, captions | 5.9:1 ✅ |
| `--bc-text-muted` | `#C4C4C4` | Body copy, descriptions, partner logos | 11.4:1 ✅ |
| `--bc-text` | `#F8F8F8` | Headlines, nav, buttons, icons | 18.6:1 ✅ |
| `--bc-yellow` | `#F9C318` | Logo / wordmark / focus ring only | 12.1:1 |
| `--bc-yellow-deep` | `#A88020` | Logo gradient only — not for UI | — |
| `--bc-scrim` | `linear-gradient(90deg, rgba(10,10,10,.88) 0%, rgba(10,10,10,.55) 40%, rgba(10,10,10,0) 70%)` | Left-side darkening on every photo that carries text | — |

Text on photos: the scrim must keep the area behind text no lighter than about `#3A3A3A` (white ≥ 10:1, muted ≥ 6.5:1). Check the brightest frame of any carousel.

## Typography
Closest free matches to the mockup, picked by rendering candidates side-by-side with it (the mockup's exact font isn't known).

| Role | Font | Weight | Style |
|---|---|---|---|
| Display: hero headline, tile titles, footer wordmark | **Syncopate** | 700 | Uppercase, tracking 0.02em, line-height 1.0–1.1 |
| Sub-headline (e.g. "RACING IS OUR DNA") | **Syncopate** | 400 | Uppercase, tracking 0.02em |
| Nav, CTA labels, eyebrow labels, footer links | **Syncopate** | 400 | Uppercase, 11–13px, tracking 0.08–0.18em |
| Section label (e.g. "PARTNERS") | **Syncopate** | 400 | Uppercase, 12–14px, tracking **0.45em** |
| Body copy, descriptions, tables, story prose | **Montserrat** | 400 / 500 | Sentence case, line-height 1.55 |
| Burmese | **Noto Sans Myanmar** | 400 / 700 | Line-height ≥ 1.8; never fake-uppercase or letter-space Burmese |
| Thai | **Noto Sans Thai** | 400 / 700 | Line-height ≥ 1.6; no wide tracking |

- Syncopate only has 400 and 700, and it's an all-caps face: use it for uppercase UI only, never for paragraphs.
- Syncopate is very wide — budget for it. Long words (PROGRAMME) need room on mobile; titles may wrap to 2 lines as in the mockup.
- Load via `next/font/google` with `display: swap`, latin subset; Myanmar and Thai fonts load only on their locales.

Type scale (desktop 1440 → mobile 375):

| Token | Desktop | Mobile | Font |
|---|---|---|---|
| `display` | 64px | 34px | Syncopate 700 |
| `subdisplay` | 40px | 20px | Syncopate 400 |
| `title` (tile / section) | 28px | 18px | Syncopate 700 |
| `body` | 15px | 14px | Montserrat 500 |
| `label` (nav, CTA) | 12px | 12px | Syncopate 400, tracking 0.12–0.18em |
| `label-wide` (section label) | 13px | 12px | Syncopate 400, tracking 0.45em |
| `micro` (footer links) | 11px | 11px | Syncopate 400, tracking 0.1em |

## Layout
- Max width 1440px; side padding 64px desktop / 32px tablet / 24px mobile. Text blocks left-aligned to that padding.
- Edge-to-edge image sections — no gutters between tiles, only 1–2px `--bc-seam` lines.
- Sharp corners everywhere (radius 0). The only round shapes are the circular arrow buttons.
- No drop shadows, no glows, no gradients except photo scrims.

## Components (from the mockup)
**Header** — solid `--bc-bg`, 72px desktop / 64px mobile, sticky. Full-color logo left (links home). Right-aligned nav: THE TEAM · OUR DRIVERS · RACING PROGRAMME · LATEST STORIES · PARTNERS. Current page: 1px `--bc-text` underline 6px below the label. Mobile: logo + 3-line hamburger (thin, white) opening a full-screen `--bc-bg` menu with links in `title` size, staggered fade-in. The mockup's search icon is **left out of v1** (decided). A language switch is added only when a second locale goes live.

**Hero carousel** — full-bleed photo, cinematic aspect (about 21:9 desktop, 1:1 mobile; 4:5 once a suitable photo exists — see `assets.md` safe crops), `--bc-scrim` from the left. Text block left, vertically centered: display headline, sub-display line, then the circle CTA. Bottom-left slide indicators: 24×2px bars, active `--bc-text`, inactive `--bc-grey-500`. Autoplay 6s, pauses on hover/focus, swipe on mobile, no autoplay with reduced motion. With a single slide: no indicators, no autoplay.

**Circle CTA** — 40px circle (32px inside tiles), 1px `--bc-text` border, centered arrow icon (16px, 1.5px stroke), optional label to the right (`label` style, 16px gap). Hover: circle fills `--bc-text`, arrow turns `--bc-bg`, 200ms. Focus: 2px `--bc-yellow` ring with 3px offset. Whole tile or row is the hit area, not just the circle.

**Feature tile** (2×2 grid desktop) — photo fills the tile, subject on the right, `--bc-scrim` on the left. Inside, 56px from the left: `title` (max 2 lines), `body` in `--bc-text-muted` (max 3 lines, ~32 characters per line), circle CTA. Tile height about 300px desktop. Hover: image scales 1.0→1.03 over 600ms.

**Mobile tile row** — stacked full-width rows about 104px tall, `title` left (max 2 lines), circle CTA right, photo behind with the left scrim, 1px seams between rows.

**Partners strip** — `--bc-surface` band. Desktop: "PARTNERS" in `label-wide` on the left, then partner logos in single-color `--bc-text-muted`, separated by 1px × 36px `--bc-line` vertical dividers, evenly spaced. Mobile: label centered on top, logos in one row below with dividers. Title partner (YMC) takes the first slot. With a single partner: label + one logo, no dividers. YMC's logo is black + red on white, so its black parts vanish on our dark background: use a reverse (white) version from YMC; until one is approved, show it on a small `--bc-text` (white) plate rather than recoloring it ourselves.

**Footer** — `--bc-bg-deep`. Logo monogram + "B.C RACING" wordmark in `--bc-yellow` (Syncopate 700) left; nav links in `micro` center; YouTube / Instagram / Facebook line icons (20px, `--bc-text`) right. Below: © line in `--bc-grey-400`. Social icons only for confirmed accounts. Mobile: logo centered, links stacked, icons in one row.

**Icons** — `lucide-react`, 1.5px stroke, white. No other icon family.

### Inner-page components
The mockup only shows the homepage. These extend its language: same tokens, same type, same restraint.

**Page hero band** — top of every inner page. Full-bleed photo, 50vh desktop / 40vh mobile (min 320px), `--bc-scrim`, eyebrow `label` (e.g. "B.C RACING"), page title in `display`. Falls back to `PhotoPlaceholder` when there's no photo.

**Section header** — `label-wide` section label + 48px × 1px `--bc-line` rule, then optional `title`.

**Facts row** — 2–4 stat blocks: value in Syncopate 700 (40px desktop / 28px mobile, `--bc-text`) over a `label` in `--bc-grey-400`. Hairline dividers between blocks. Only confirmed facts render.

**Spec table / results table** — full-width rows, 1px `--bc-line` separators, `label` column headers in `--bc-grey-400`, values in Montserrat 500 `--bc-text`. No zebra striping, no boxes. Mobile: results table becomes stacked rows (round + circuit on top, positions below).

**Driver feature** — two columns on desktop: cut-out portrait (bottom-aligned, on `--bc-bg` with a faint radial lift `#121213` behind) and text column (name in `display`, flag + number as a `label` row, bio in `body`, socials as icon row). Stacks on mobile, portrait first.

**Story card** — 16:9 cover (graded), `label` meta line (date · circuit) in `--bc-grey-400`, title in Syncopate 700 20px, excerpt 2 lines in `--bc-text-muted`. Whole card is the link; hover zooms the image as on tiles. Grid: 3 columns desktop, 2 tablet, 1 mobile; 1px seams, no gaps.

**Story prose** — max width 68ch, Montserrat 400 18px / 1.7, `--bc-text-muted` body, `--bc-text` headings in Syncopate 700, links `--bc-text` with 1px underline (never yellow), images full column width with captions in `--bc-grey-400`.

**PhotoPlaceholder** — used wherever a real photo is missing. `--bc-surface` fill with a faint oversized BC monogram outline (`--bc-seam`, about 4% visible) anchored right. In dev only, a small `[PHOTO TBC: description]` label. Never fill gaps with stock, AI or mockup imagery.

**Dev fact badge** — dev builds only: dashed 1px outline + tiny label (`OBSERVED` / `TBC: …`) around unconfirmed facts. Never rendered in production.

**Empty state** — one `title` line + one `body` line + a circle CTA (e.g. to socials). Centered in the section.

**404** — `display` "404", one line, circle CTA "BACK HOME".

## Photography & art direction
The mockup's look: low-key, moody, cinematic. Deep crushed blacks, warm golden highlights, slight desaturation, motion blur on track shots, shallow depth of field on people, team kit in black and yellow.

- Grade every photo toward that look before it goes on the site: lower exposure and shadows, warm highlights, desaturate about 15–25%, add a subtle vignette.
- Subjects sit right of center so the left scrim has space for text.
- Our real car photo is a bright daytime shot with a blue/red Voltronic livery, so it won't match the mockup out of the box. Grade it hard, crop tight, and plan a dusk/night shoot (the PTRS night race is ideal) for the hero.
- The mockup's car, people and partner logos (ALPHA, NEXUS, VERITAS) are AI placeholders: never ship them as if they were real.

## Motion
- Hero crossfade 800ms; text block fades up 24px, 600ms ease-out, staggered 80ms.
- Tiles: image zoom on hover (above); sections reveal once on scroll with a fade.
- Respect `prefers-reduced-motion`: no autoplay, no zoom, no reveals.

## Logo
- File: `media/bcracinglogo.png` (800×800, transparent). Get an SVG plus white and black single-color versions from the designer.
- Header: full-color lockup. Footer: monogram + Syncopate wordmark in yellow, as in the mockup.
- Clear space at least the height of the "B" counter. Minimum width 96px (lockup), 32px (monogram).

## Voice
- Short, declarative, confident. No hype words.
- Pride in Myanmar is the emotional core.
- Mockup tagline "RACING IS OUR DNA" — **proposed**, confirm with the team before launch.
- Burmese and Thai copy written or reviewed by native speakers.
