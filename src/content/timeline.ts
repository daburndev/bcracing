/** Team + driver career timeline. Mirrors docs/context/team.md → Timeline. Production shows confirmed entries only. */

export type TimelineSubject = "team" | "driver";
export type TimelineType = "milestone" | "result" | "championship";

export type TimelineEntry = {
  id: string;
  /** "YYYY", "YYYY-MM" or "YYYY-MM-DD". Omit while the date is TBC. */
  date?: string;
  subject: TimelineSubject;
  type: TimelineType;
  title: string;
  summary?: string;
  series?: string;
  circuit?: string;
  carClass?: string;
  result?: { position?: string; classPosition?: string };
  photo?: { src: string; width: number; height: number; alt: string };
  /** Slug of a related story in content/stories. */
  story?: string;
  /** Show on the landing page. */
  highlight?: boolean;
  status: "confirmed" | "observed" | "tbc";
  /** Where the fact came from (required for confirmed/observed). */
  source?: string;
  /** What is missing, for tbc entries (dev badge). */
  tbc?: string;
};

export const timeline: TimelineEntry[] = [
  {
    id: "2016-international-debut",
    date: "2016",
    subject: "driver",
    type: "milestone",
    title: "International debut",
    summary: "Zaw Myo Paing makes his international racing debut.",
    highlight: true,
    status: "confirmed",
    source: "Ronald, 2026-11-12",
  },
  {
    id: "team-founded",
    subject: "team",
    type: "milestone",
    title: "B.C Racing founded",
    summary: "Zaw Myo Paing founds B.C Racing, Myanmar's first international professional racing team.",
    highlight: true,
    status: "tbc",
    tbc: "founding year",
  },
  {
    id: "2026-ptrs",
    date: "2026",
    subject: "team",
    type: "milestone",
    title: "Racing in the PT Maxnitron Racing Series",
    series: "PTRS",
    highlight: true,
    status: "observed",
    source: "PTRS signage in 2026 team media (year to confirm)",
  },
  {
    id: "2026-results",
    date: "2026",
    subject: "team",
    type: "result",
    title: "2026 race results",
    status: "tbc",
    tbc: "results by round",
  },
];
