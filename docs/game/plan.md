# Build plan — "Race at Buriram" web mini game (v1.1)

A browser racing game on the B.C Racing website: the player drives the B.C Racing car (driver Zaw Myo Paing) on the Buriram International Circuit Grand Prix layout against 19 AI cars, with title partner YMC and the 2027 partners on trackside boards.

Full research and reasoning (circuit data, licensing, tech choice, sponsor value): the plan doc linked in the PR that added this file. This file is the build spec. **Status: waiting for Ronald to approve the Proposed rows in `docs/memory/decisions.md` dated 2026-12-09 before G0 starts.**

## Kickoff prompt (paste into Claude Code, ideally in plan mode)
```
Read CLAUDE.md, then docs/game/plan.md, docs/context/brand-design.md and docs/context/site-spec.md.
Check the 2026-12-09 Proposed rows in docs/memory/decisions.md and tell me which ones block G0.
Summarise your understanding in 5–8 bullets, list anything unclear or blocking, then propose how you'll do G0.
Wait for my OK before installing anything or changing files.
```

## Ground rules (in addition to CLAUDE.md)
- Website v1 rules still apply to every existing route. The game must not slow them down: `three` and all game code load **only** on `/play/race`.
- **Track and car models are our own work.** Never import, convert or trace meshes, textures or AI lines from Assetto Corsa or any other game/mod. The AC Chang mods may be driven and screenshotted as visual reference only.
- Track shape comes from OpenStreetMap (`highway=raceway`, ODbL): credit "© OpenStreetMap contributors" on `/play`.
- Circuit name: use "Buriram GP layout" in the UI until the circuit gives written OK to use "Chang International Circuit" / "Buriram International Circuit" and logos (fact status `tbc` until then).
- Cars are generic small hatchbacks/sedans in Group N style. No real maker badges or exact body copies (the real car is a Honda Jazz; the game car is "inspired by", not a replica). Rival cars get fictional team names and liveries.
- Sponsor boards read `src/content/partners.ts`; only partners with a confirmed `logoApproval` show their logo.
- Design: game menus and HUD follow `brand-design.md` (Syncopate uppercase labels, Montserrat body, white chrome, circle outline buttons, sharp corners, yellow only for logo + focus ring). Inside the 3D world, livery and sponsor boards keep their own colours (treated like photography).

## Track facts (Grand Prix layout)
| Fact | Value |
|---|---|
| Length | 4.554 km |
| Turns | 12 (7 right, 5 left), runs clockwise |
| Width | 12 m |
| Longest straight | ~1,000 m |
| Coordinates | 14.9628 N, 103.0850 E |
Sources: Wikipedia "Buriram International Circuit", motogp.com Thailand circuit page. Check corner shapes against the official track map before locking the spline.

## Architecture
```
src/app/play/page.tsx                 /play — static landing in the site shell (hero, how to play, partners, start CTA)
src/app/(game)/play/race/layout.tsx   full-screen layout: no Header/Footer
src/app/(game)/play/race/page.tsx     static page that mounts <GameCanvas> client-only
src/game/                             framework-free TypeScript game code (no React inside)
  engine/     renderer, loop (fixed-step physics, interpolated render), input (touch/tilt/keyboard/gamepad)
  track/      spline, mesh builder, racing line + target speeds, checkpoints
  cars/       arcade car physics, player controller, AI driver
  race/       grid, start lights, laps, positions, results
  hud/        DOM overlay HUD (not WebGL text)
  assets/     loaders for glTF + texture atlas
src/content/game.ts                   game copy, car + grid data, settings (Fact model where relevant)
public/game/                          track.json (spline + racing line), *.glb models, atlas textures
scripts/game/                         offline tools: OSM → track.json, racing-line solver
```
- Route-group check: confirm `(game)` route group + nested layout behaves as expected in Next 16 (read `node_modules/next/dist/docs/`), and that `ensureStatic = "navigation"` still passes.
- Load the game with a client component that dynamic-imports `src/game` after mount.
- Rendering: Three.js, WebGL2, low-poly, baked lighting, one shared atlas for boards. Budget: ≤ 100k triangles on screen, ≤ 5 MB total download for `/play/race`, 60 fps on a mid-range Android (target 30 fps floor on low-end with the Low quality preset).
- Physics: own arcade model (no physics engine dependency). Fixed 120 Hz step.

## AI (19 cars)
1. Racing line + target speed per point, computed offline into `track.json`.
2. Each AI: pure-pursuit steering to a look-ahead point, brake/throttle to target speed, lateral offset to overtake/defend.
3. Per-car skill, aggression and small random errors so the field spreads.
4. Light rubber-banding on Easy only.
5. Car-to-car collisions as circles/capsules, no damage; optional ghost first 5 s.
6. Far cars tick at reduced rate and use low-LOD meshes.

## Phases — stop for review after each (screenshots + a short screen recording)
### G0 — Setup & track data
1. Ronald approves deps: `three` (+ `@types/three`). Check current versions.
2. `scripts/game/osm-to-track.mjs`: fetch the raceway way(s) via Overpass, project to metres, smooth into a closed spline, scale to 4.554 km, write `public/game/track.json`. Commit the raw OSM extract with attribution.
3. Racing-line + target-speed solver into the same file.
4. Routes `/play` and `/play/race` stubs; `/play` not linked anywhere yet.
**Done when:** a debug top-down render of the spline + racing line matches the official map; build, lint, typecheck pass; first-load JS on every existing route unchanged.

### G1 — Drivable prototype
Track mesh (asphalt, kerbs, grass, run-off, walls), one player car, chase camera, touch + keyboard controls, lap timer, reset-to-track.
**Done when:** a full lap is drivable on a real phone in landscape at ≥ 50 fps; reduced-motion disables camera shake.

### G2 — Race with 19 AI
Grid of 20, start lights, 3 laps, positions, results screen, difficulty Easy/Normal/Hard.
**Done when:** 10 AI-only test races finish with no car stuck or off-track > 5 s; ≥ 45 fps on mid-range Android with 20 cars.

### G3 — Brand & polish
B.C Racing livery (from approved assets), sponsor boards from `partners.ts`, `/play` landing page in site design, HUD + menus per brand rules, sound (engine, tyres, crowd), quality presets, "rotate your phone" screen, pause menu, OSM credit.
**Done when:** `/ui-check /play` passes; Lighthouse mobile on `/play` meets the CLAUDE.md quality bar; Ronald approves screenshots.

### G4 — Launch links
Homepage tile "Race at Buriram" (after Our journey), CTA on `/racing`, footer + mobile menu link, sitemap entry, OG image.
**Done when:** `/ui-check` passes on `/`, `/racing`; Ronald approves; deploy only when Ronald says so.

### G5 — Online (separate approval)
Leaderboard (name + time), share-result image, analytics for sponsor reports. Needs a backend (proposed: Supabase) and a name field: both are outside v1 rules, so this phase starts only after Ronald decides.

### Later
Night race (floodlights), ghost of Zaw Myo Paing's real lap, Songkhla street circuit, Burmese/Thai UI.

## Open questions for Ronald
- Approve `three` dependency and the v1.1 scope (Proposed rows, 2026-12-09).
- 2027 car livery files and the other partners' logos (only YMC in `partners.ts`).
- Circuit name/logo permission: who contacts the circuit?
- Launch target: before PTRS Round 1, Buriram, 30 Jul 2027?
