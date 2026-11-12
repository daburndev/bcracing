import type { Fact } from "@/content/types";

export type RaceResult = {
  round: string;
  circuit?: string;
  date?: string;
  race: string;
  position: string;
  classPosition?: string;
};

export type CalendarRound = { round: string; circuit: string; dates: string };

/** Mirrors docs/context/team.md → "Series background" (public info) and TBC list. */
export const season = {
  series: {
    status: "confirmed",
    value: "PT Maxnitron Racing Series (PTRS)",
    source: "Ronald, 2026-11-12",
  } as Fact<string>,
  /** Public series info; shown alongside the series once our participation is confirmed. */
  seriesAbout: {
    status: "observed",
    value:
      "Backed by PTG, the 2026 season ran seven races across three weekends, with the finale at the Songkhla Grand Prix street circuit.",
    source: "Public info, Nov 2026 (team.md → Series background)",
  } as Fact<string>,
  /** Real results only (Ronald, 2026-11-12). Add rounds as they are confirmed. */
  results2026: {
    status: "confirmed",
    value: [
      { round: "Race 4", race: "Siam Group N", position: "P5" },
      { round: "Race 5", race: "Siam Group N", position: "P3" },
    ],
    source: "Ronald, 2026-11-12 (results list)",
  } as Fact<RaceResult[]>,
  calendar2027: { status: "tbc", label: "2027 calendar (dates + circuits)" } as Fact<CalendarRound[]>,
};
