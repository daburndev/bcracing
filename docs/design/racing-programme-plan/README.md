# Racing Programme — proposed UI/UX direction

Prepared 12 November 2026. Scope: `/racing`. This is a design plan and composition study, not a replacement implementation. The existing page remains in place.

## Purpose

Help a public visitor understand where B.C Racing will compete, and give a business owner or sponsor enough specific, credible information to continue exploring the team. The page should feel like a real team's racing programme, with its own competition identities and evidence.

The present implementation is accurate but under-designed: three repeated numbered rows, a generic slogan, the same car image twice, and a historical table dominated by unknown fields. The layout allocates space evenly rather than according to what each piece of content needs.

## Audience and information priority

| Viewer | Question to answer | Design response |
|---|---|---|
| Public / fans | Where will the team compete? | Name the competitions, discipline and country together. Show the complete programme in normal page flow. |
| Business owners | Is this a serious, identifiable team? | Use the actual B.C identity, real racing photography, a named founder-driver and contextualised results. |
| Current / prospective sponsors | What programme would the association support? | Distinguish circuit, drift and YMC participation. Keep competition marks separate from sponsor marks. |
| Executives / media | Can I understand the programme quickly and inspect the evidence? | A concise opening, clear headings, readable copy, accurate dates and a direct route to the team, partners and history. |

## Recommended direction

An editorial page organised around the content, with deliberate changes of pace. Retain the near-black palette, Syncopate / Montserrat, sharp edges, restrained white controls and authentic assets. Use the competitions' identities as content. Give the programme an identifiable structure without decorative numbering or interchangeable feature cards.

### 1. A direct opening

- Page title: **Our Racing Programme**. Supporting copy: **Circuit racing and drift in Thailand. All YMC events in Myanmar.**
- Use a compact typographic masthead. The circuit photograph belongs to the circuit chapter below; do not repeat it in a separate generic hero.
- Follow with a quiet local index: Circuit / Drift / YMC events. Each anchor includes its country and lands below the header.
- All three programme strands remain visible without selecting tabs. Show the programme as planned participation; apply the year **2027** specifically to PTRS, which is the dated plan supplied by Ronald.

### 2. Circuit racing — a photograph with substance

- Lead with the existing verified-safe car photograph in a broad landscape frame. Preserve the car as the subject; keep essential copy outside the image.
- Pair it with the PTRS identity, **PT Maxnitron Racing Series 2027**, **Thailand**, and a short statement of planned participation.
- Use an approximately 60/40 image/text composition on desktop. On mobile: discipline and country, competition identity and title, image, supporting detail.
- This is the principal photographic moment. Do not imply that the existing car photograph shows the 2027 car or a 2027 event.

### 3. Drift — one category, two distinct identities

- A dedicated shared section labelled **Drift / Thailand** containing **D1 Grand Prix** and **DC Drift Competition**.
- Use the two supplied images, with their readable competition names below. Align by optical weight, not identical image dimensions.
- D1 is a dark transparent mark: use a compact white plate with clear space. DC retains its supplied red/white artwork on a dark field. Trim empty margins only; preserve artwork and proportions.
- The section is one continuous composition with a quiet divider, rather than two boxed marketing cards.
- On narrow phones, stack the competition identities at a readable size. On larger phones, use two columns only if names and marks fit comfortably.
- A circuit photograph must not stand in for a drift photograph. Additional genuine drift imagery can enrich a later revision.

### 4. YMC events — a distinct chapter at home

- Lead with **Myanmar**, **All YMC events**, the YMC mark and one short sentence confirming the intended scope.
- Give this chapter a quieter typographic composition. It should feel like an intentional change of pace, not the third copy of the circuit layout.
- Do not reuse the Thailand garage photo as evidence of a Myanmar event. Use an actual YMC event photograph later when an appropriate one is supplied.
- YMC is both the title partner already confirmed by the team and the organisation named in the event programme. State the relevant role in each context; do not imply D1 or DC are sponsors.

### 5. Evidence, with context

- Replace the six-column recap on this route with a compact **Selected results / 2026** section showing the two confirmed results: PTRS Race 5 — P3, and Race 4 — P5, both in Siam Group N.
- Keep year, competition, race and class alongside each finish. Omit unknown circuit/date/class-position columns.
- Provide **Explore our racing history** to `/racing/timeline` for the full record.
- Results are historical evidence, separate from the upcoming programme. No aggregate stats are needed.

### 6. A useful next step

- Introduce the accountable team identity briefly: **Zaw Myo Paing — founder and driver**.
- The current scope supports **Our partners** → `/partners`, with a secondary team/history link.
- An optional clarification is pending: should a prospective sponsor instead request a conversation or download a team profile? Either requires an actual approved destination or document before implementation.
- Do not write a sponsorship benefits section until deliverables, audiences, hospitality/activation options and any commercial claims are supplied and approved. Show real scope and evidence now.

## Mobile behaviour

1. Show the page purpose and both countries immediately. Keep the main title around 30–34px in Syncopate, with deliberate line breaks; supporting body is 16px Montserrat with approximately 1.6 line height.
2. Use a simple in-page index with at least 44px effective touch targets. Keep it in normal flow initially; avoid stacking a second sticky bar under the global header.
3. Present information in a meaningful reading order, not a scaled desktop spread. Use 24px gutters, full readable competition names, then imagery and detail.
4. Keep all categories accessible by vertical scrolling. No autoplay, swiping requirement, hidden category tabs or hover-only content.
5. Keep logo plates small and proportionate. Give D1 and DC enough clear space to read without consuming an entire phone screen.
6. Present each historical finish as a complete, short result line. Put the next step within comfortable reach after the evidence, without a large empty band.

## Assets and brand treatment

| Asset | Proposed treatment | Limit |
|---|---|---|
| `media/d1.png` | Original black mark on a small light plate | 316×316 source; keep the display modest and preserve the distressed artwork. |
| `media/dcdriftcompetition.jpeg` | Original red/white mark, black margins trimmed | 446×448 source; preserve the logo and avoid oversized soft artwork. |
| Existing PTRS mark | Native supplied colours on dark | Associated with circuit participation, not the sponsor list. |
| Existing YMC mark | Current approved white plate | Differentiate its event-programme and title-partner roles. |
| Existing car crop | Single landscape feature in Circuit | Only processed safe crops; original forbidden zone remains excluded. |

Logo-use approval for D1 and DC was given by Ronald in this conversation on 12 November 2026. The originals remain unchanged. No new stock or generated imagery is proposed.

## Content boundaries

- Confirmed: the team's planned PTRS 2027 participation; D1 and DC grouped as Drift in Thailand; all YMC events in Myanmar; the two 2026 results; founder-driver identity.
- Not supplied: specific upcoming dates/venues, round entries, drift class/car, event audience figures, sponsor benefits, media reach, commercial terms, a sponsorship document or contact destination.
- Dates can be added when confirmed. The interface must not confuse an approved team plan with formal registration or completed participation.

## Implementation plan after design review

1. Update `programme.ts` so each competition owns its name and optional logo, rather than using a string array and one category-level logo. Preserve fact status and source attribution.
2. Add D1 plate and DC crop jobs to the existing image pipeline; keep originals immutable and make generated outputs reproducible.
3. Replace the repeated row component with a programme masthead and dedicated Circuit, Drift, YMC and selected-results compositions. Reuse existing container, type, link and focus primitives.
4. Use confirmed content only in production. Keep `/racing/timeline` as the complete history. Retain the existing site navigation and homepage programme link.
5. Review at 375, 768, 1280 and 1920px, then verify keyboard navigation, readable marks, heading order, anchor offsets, contrast, no horizontal overflow and real link destinations.
6. Run lint, type checking and the production build; report any environment restriction separately. Check mobile performance after the new asset outputs are in place.

## Acceptance criteria

- A viewer can identify the intended competitions, their categories and countries from the opening and first programme scan.
- D1 and DC read as a shared Drift programme, with their individual identities intact.
- The circuit photograph appears once; the two countries are never represented by misleading imagery.
- Supporting copy contributes information. No generic slogan, decorative row numbers, invented sponsor metrics or unknown-filled tables.
- A sponsor can see the programme's scope, the accountable team identity, confirmed racing evidence and a clear next step.
- The mobile layout is designed for reading at 375px, with no required sideways navigation.

## Review files

`index.html` is a self-contained composition study with Desktop and Mobile view controls. It uses the actual supplied assets and existing brand fonts. It is stored with this plan and is not part of the public application.
