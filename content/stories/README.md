# Stories

One `.mdx` file per story. The file name is the URL: `2026-season-recap.mdx` → `/stories/2026-season-recap`.

```mdx
---
title: "2026 season recap"
date: "2026-10-20"            # YYYY-MM-DD, newest first
excerpt: "One or two sentences for the list and search results."
cover: "/images/stories/2026-season-recap.webp"   # optional
coverAlt: "Describe the photo"                     # required with cover
round: "Round 3"              # optional
circuit: "Songkhla street circuit"   # optional
draft: true                   # true = dev only; set false to publish
---

Body in Markdown. Use <Figure src="/images/..." width={1600} height={900} alt="..." caption="..." /> for images.
```

**Cover photos:** put the original in `media/stories/<slug>.jpg` and run `npm run images`; it writes a graded 16:9 `public/images/stories/<slug>.webp`. Check the crop by eye: no royal imagery or official emblems, and nothing from the forbidden zone of `car.JPG`.

**Rules:** real, team-approved content only. No invented results, quotes or people. Drafts never reach production.
