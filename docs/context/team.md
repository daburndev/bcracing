# Team facts — B.C Racing

Human-readable source of truth for every fact on the site. `src/content/*.ts` mirrors it using the `Fact` status type (see `site-spec.md`) — when one changes, update the other.
**Confirmed** = published. **Observed** = seen in our media; shown in dev only until the team says yes. **TBC** = unknown; dev shows a placeholder, production omits it.

## Confirmed
| Fact | Value | Source |
|---|---|---|
| Team name | B.C Racing (styled "B.C RACING" in the logo) | Logo file |
| Positioning | Myanmar's first international professional racing team | Ronald |
| Competes in | Thailand's circuit racing series | Ronald |
| Title sponsor | Yangon Motorsport Complex (YMC) | `media/titlesponsor.jpg` |
| Logo display OK | YMC, FIA and PTRS logos may be shown on the site | Ronald, 2026-11-12 |
| Team distinction | Only Myanmar professional international racing team with FIA certified drivers | Ronald, 2026-11-12 |
| Drivers' international debut | Since 2016 ("International debut since 2016") | Ronald, 2026-11-12 |
| Driver | Zaw Myo Paing ("Z.M. Paing" on the race-suit belt) | Ronald, 2026-11-12 |
| Founder | Zaw Myo Paing — founder of B.C Racing and its driver | Ronald, 2026-11-12 |
| Series | PT Maxnitron Racing Series (PTRS) | Ronald, 2026-11-12 (supplied the PTRS logo for the Racing Programme card) |
| Social accounts | @bcracingofficial on Facebook, Instagram, TikTok and YouTube | Ronald, 2026-11-12 |

## Observed (confirm before publishing)
| Fact | What we see | Where |
|---|---|---|
| Circuit in photo | Chang International Circuit, Buriram | `media/car.JPG` |
| Car | Honda Jazz (3rd gen), race number 96 — windscreen reads "N96" (class prefix?) | `media/car.JPG` |
| Livery | Blue / white / red with Voltronic branding — **not** the team's yellow/black | `media/car.JPG` |
| Driver nationality | Myanmar flag on race-suit belt | `media/driver.PNG` |
| Driver kit | Sparco race suit, Maxnitron chest patch | `media/driver.PNG` |
| Possible partners on car | Voltronic (most prominent), others small/illegible | `media/car.JPG` |

## Timeline (team + driver career)
Mirrors `src/content/timeline.ts`. One row per entry; only **Confirmed** rows are published. Real results only, with a source.
| Date | Team / Driver | Type | Entry | Result | Country | Status | Source |
|---|---|---|---|---|---|---|---|
| 2016 | Driver | Milestone | International debut (Zaw Myo Paing) | — | — | Confirmed | Ronald, 2026-11-12 |
| 2017 | Driver | Result | KPM Track Play — Bira Circuit | P5 | Thailand | Confirmed | Ronald, 2026-11-12 (results list) |
| 2017 | Driver | Result | PTT BRIC Drift Attack | P5 | — | Confirmed | Ronald, 2026-11-12 |
| 2018 | Driver | Result | Underground Drift Thailand | P2 | Thailand | Confirmed | Ronald, 2026-11-12 (results list) |
| 2018 | Driver | Result | Northeast Underground | P6 | — | Confirmed | Ronald, 2026-11-12 |
| 2019 | Driver | Result | MASDC Round 1 | P2 | Myanmar | Confirmed | Ronald, 2026-11-12 (results list) |
| 2020 | Driver | Result | MASDC Round 2 | P1 (winner) | Myanmar | Confirmed | Ronald, 2026-11-12 (results list) |
| 2020 | Driver | Championship | Myanmar Drift Master title | Champion | Myanmar | Confirmed | Ronald, 2026-11-12 (results list) |
| 2021 | Driver | Result | Friendship Drift — Time Attack | P2 | Myanmar | Confirmed | Ronald, 2026-11-12 (results list) |
| TBC | Team | Milestone | B.C Racing founded by Zaw Myo Paing | — | — | TBC: year | — |
| 2026 | Team | Result | PTRS Race 4 — Siam Group N | P5 | Thailand | Confirmed | Ronald, 2026-11-12 (results list) |
| 2026 | Team | Result | PTRS Race 5 — Siam Group N | P3 | Thailand | Confirmed | Ronald, 2026-11-12 (results list) |

Landing highlights: 2016 debut · 2018 Underground Drift Thailand P2 · 2020 Myanmar Drift Master champion · 2026 PTRS Race 5 P3 (+ founding once dated).

## Series background (public info, Nov 2026)
- PTRS is backed by PTG (PT / Maxnitron fuel & lubricants brand).
- 2026 season: 7 races across 3 weekends. Round 2 was at Chang International Circuit, Buriram (14–16 Aug 2026); the finale was the Songkhla Grand Prix street circuit (14–18 Oct 2026).
- 2026 classes: Siam GTMC, Siam GTRC, Siam Truck, Siam Group A, Siam Group N, Siam Eco. Support races include Isuzu Challenge Thailand and Honda One Make Race.
- The 2026 season is finished → the site should show a **2026 season recap** and the **2027 season** (dates TBC).

## TBC — need from the team
- [x] Driver's full name in English: Zaw Myo Paing (Ronald, 2026-11-12)
- [ ] Driver's name in Burmese, short bio, racing history, nationality line
- [ ] Is Zaw Myo Paing the only driver? Any co-drivers / reserve drivers?
- [ ] Car class confirmed: Siam Group N (Ronald, 2026-11-12). Still TBC: car's official name/spec (engine, power, weight, gearbox)
- [ ] 2026 results per race: Race 4 P5 and Race 5 P3 confirmed (Siam Group N); other rounds, circuits and dates still TBC
- [ ] 2027 calendar (dates + circuits) once PTRS publishes it
- [ ] Founding year, base (Yangon? Bangkok?), team principal / key people
- [ ] Team story / mission statement in the team's own words
- [ ] Full partner list with tiers (title / official / supplier), logo files in SVG or high-res PNG, and permission to display
- [ ] Is Voltronic a team partner or a car-owner/livery partner?
- [ ] Will the 2027 car carry B.C yellow/black livery?
- [x] Official social links: @bcracingofficial on Facebook, Instagram, TikTok, YouTube (Ronald, 2026-11-12)
- [ ] Domain name (e.g. bcracing.com / bcracingmm.com) and who owns it
- [ ] Tagline: is "RACING IS OUR DNA" (from the mockup) the team's line?
- [ ] One line about YMC for the Partners page (logo display OK: Ronald, 2026-11-12)
- [ ] At least 1–2 real stories for launch (e.g. 2026 season recap) — written or approved by the team

Not needed for v1: partnership/media contact email (no enquiry path at launch).

## Upcoming racing programme — confirmed 2026-11-12

Ronald confirmed the following planned participation for `/racing`. These are the team's upcoming plans; dates, venues and individual round entries have not been supplied.

| Category | Competition / scope | Country | Source |
|---|---|---|---|
| Circuit racing | PT Maxnitron Racing Series 2027 | Thailand | Ronald, 2026-11-12 (programme brief) |
| Drift | D1 Grand Prix | Thailand | Ronald, 2026-11-12 (programme brief) |
| Drift | DC Drift Competition | Thailand | Ronald, 2026-11-12 (programme brief) |
| YMC events | All Yangon Motorsport Complex events | Myanmar | Ronald, 2026-11-12 (programme brief) |

Mirrored in `src/content/programme.ts`. D1 and DC share the Drift category. The year 2027 was specified for PTRS; other competition dates remain unspecified. The 2026 results remain historical, separate from this upcoming programme. Existing logo-display approval covers PTRS and YMC; D1 and DC are presented by name.
