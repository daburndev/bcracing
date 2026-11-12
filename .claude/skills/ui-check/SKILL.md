---
name: ui-check
description: Visual QA of a B.C Racing site route against the approved mockup and brand rules. Use after any UI change and before saying UI work is done.
argument-hint: <route, e.g. / or /drivers>
---

# UI check: $ARGUMENTS

1. Make sure the dev server is running on port 3000 (start `npm run dev` in the background if it isn't).
2. Run `npm run shots -- $ARGUMENTS` (route defaults to `/` if none was given).
3. Open and look at the screenshots at 375 and 1280 carefully, and at 768 and 1920 briefly. Open `docs/design/ui-reference.png` for comparison.
4. Check every item below and note each failure with where it is and how to fix it.

**Color**
- [ ] Yellow `#F9C318` appears only in the logo, the footer "B.C RACING" wordmark and focus rings
- [ ] No light sections; surfaces are `#0A0A0A` / `#121213` / `#070807`
- [ ] Text over photos sits on the left scrim and is clearly readable

**Type**
- [ ] Syncopate (uppercase) for display, titles, nav, labels; Montserrat for body
- [ ] Sizes and tracking match the scale in `docs/context/brand-design.md`
- [ ] No awkward wraps or overflow at 375 (watch long words like PROGRAMME)

**Layout & style**
- [ ] Side padding 64 / 32 / 24px; tiles edge-to-edge with 1–2px seams
- [ ] No border-radius except circle buttons; no shadows; no gradients except scrims
- [ ] No horizontal scroll at any width
- [ ] Composition matches the mockup's rhythm (header, hero, tiles, partners strip, footer)

**Content & images**
- [ ] No mockup/AI imagery, no stock photos; missing photos use `PhotoPlaceholder`
- [ ] No pixels from the forbidden zone of `car.JPG` (the royal tribute billboard)
- [ ] Dev badges visible only in dev; nothing unconfirmed in a production build

**Code scan** (route's components)
- [ ] No hard-coded hex colors outside the token file
- [ ] The yellow token is used only in logo/wordmark/focus styles
- [ ] Images use `next/image` with meaningful `alt`

5. Report a short table: severity (high / medium / low) · where · issue · fix. Then fix the issues, re-run the screenshots and repeat until the high and medium items are clear, unless you were asked only to report.
