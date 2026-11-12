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
  /** Shorter name for the landing track, when the title is long. */
  shortTitle?: string;
  summary?: string;
  series?: string;
  circuit?: string;
  carClass?: string;
  country?: "Myanmar" | "Thailand";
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
    id: "2017-kpm-track-play",
    date: "2017",
    subject: "driver",
    type: "result",
    title: "KPM Track Play",
    result: { position: "P5" },
    country: "Thailand",
    circuit: "Bira Circuit",
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2017-ptt-bric-drift-attack",
    date: "2017",
    subject: "driver",
    type: "result",
    title: "PTT BRIC Drift Attack",
    result: { position: "P5" },
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2018-underground-drift-thailand",
    date: "2018",
    subject: "driver",
    type: "result",
    title: "Underground Drift Thailand",
    result: { position: "P2" },
    country: "Thailand",
    highlight: true,
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2018-northeast-underground",
    date: "2018",
    subject: "driver",
    type: "result",
    title: "Northeast Underground",
    result: { position: "P6" },
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2019-masdc-round-1",
    date: "2019",
    subject: "driver",
    type: "result",
    title: "MASDC Round 1",
    result: { position: "P2" },
    country: "Myanmar",
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2020-masdc-round-2",
    date: "2020",
    subject: "driver",
    type: "result",
    title: "MASDC Round 2 — Winner",
    result: { position: "P1" },
    country: "Myanmar",
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2020-myanmar-drift-master",
    date: "2020",
    subject: "driver",
    type: "championship",
    title: "Myanmar Drift Master — Champion",
    result: { position: "P1" },
    country: "Myanmar",
    highlight: true,
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2021-friendship-drift-time-attack",
    date: "2021",
    subject: "driver",
    type: "result",
    title: "Friendship Drift — Time Attack",
    result: { position: "P2" },
    country: "Myanmar",
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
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
    id: "2026-ptrs-race-4",
    date: "2026",
    subject: "team",
    type: "result",
    title: "PT Maxnitron Racing Series — Race 4",
    shortTitle: "PTRS Race 4",
    result: { position: "P5" },
    country: "Thailand",
    series: "PTRS",
    carClass: "Siam Group N",
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
  {
    id: "2026-ptrs-race-5",
    date: "2026",
    subject: "team",
    type: "result",
    title: "PT Maxnitron Racing Series — Race 5",
    shortTitle: "PTRS Race 5",
    result: { position: "P3" },
    country: "Thailand",
    series: "PTRS",
    carClass: "Siam Group N",
    highlight: true,
    status: "confirmed",
    source: "Ronald, 2026-11-12 (results list)",
  },
];
