import { timeline, type TimelineEntry } from "@/content/timeline";
import { isDev } from "@/lib/env";

/** Entries for this build: confirmed only in production, everything in dev. */
export function getTimeline(): TimelineEntry[] {
  return timeline.filter((e) => e.status === "confirmed" || isDev);
}

const sortKey = (e: TimelineEntry) => e.date ?? "9999";

/** Newest first; undated (TBC) entries last. */
export function timelineByYear(entries = getTimeline()) {
  const sorted = [...entries].sort((a, b) => (a.date && b.date ? b.date.localeCompare(a.date) : a.date ? -1 : 1));
  const groups = new Map<string, TimelineEntry[]>();
  for (const e of sorted) {
    const year = e.date?.slice(0, 4) ?? "TBC";
    groups.set(year, [...(groups.get(year) ?? []), e]);
  }
  return [...groups.entries()].map(([year, items]) => ({ year, items }));
}

/** Landing highlights, oldest → newest (a journey reads left to right). */
export function timelineHighlights(entries = getTimeline()) {
  return entries.filter((e) => e.highlight).sort((a, b) => sortKey(a).localeCompare(sortKey(b))).slice(0, 5);
}

/** The landing section needs enough confirmed history to stand on its own (distinct years). */
export const MIN_LANDING_YEARS = 3;

/** Stats from confirmed result entries only — never typed in by hand. */
export function timelineStats(entries = getTimeline()) {
  const confirmed = entries.filter((e) => e.status === "confirmed");
  const results = confirmed.filter((e) => e.type === "result" && e.result?.position);
  const pos = (e: TimelineEntry) => Number(e.result?.position?.replace(/\D/g, "")) || Infinity;
  const years = confirmed.map((e) => Number(e.date?.slice(0, 4))).filter(Boolean);
  return {
    seasons: years.length ? new Set(years).size : 0,
    events: results.length,
    podiums: results.filter((e) => pos(e) <= 3).length,
    wins: results.filter((e) => pos(e) === 1).length,
    championships: confirmed.filter((e) => e.type === "championship").length,
  };
}

export function formatTimelineDate(date?: string) {
  if (!date) return "TBC";
  if (date.length === 4) return date;
  const [y, m, d] = date.split("-");
  const month = new Date(Date.UTC(+y, +m - 1, 1)).toLocaleString("en-GB", { month: "short", timeZone: "UTC" });
  return d ? `${+d} ${month} ${y}` : `${month} ${y}`;
}

export type TimelineYear = {
  year: number;
  items: TimelineEntry[];
  /** Years with no entries between the previous column and this one (e.g. 2022–2025). */
  gapBefore?: { from: number; to: number };
};

/** Every dated year oldest → newest, entries in date order, with gaps marked. */
export function timelineYears(entries = getTimeline()): TimelineYear[] {
  const dated = entries.filter((e) => e.date).sort((a, b) => a.date!.localeCompare(b.date!));
  const byYear = new Map<number, TimelineEntry[]>();
  for (const e of dated) {
    const y = Number(e.date!.slice(0, 4));
    byYear.set(y, [...(byYear.get(y) ?? []), e]);
  }
  const years = [...byYear.keys()].sort((a, b) => a - b);
  return years.map((year, i) => {
    const prev = years[i - 1];
    return {
      year,
      items: byYear.get(year)!,
      ...(prev !== undefined && year - prev > 1 ? { gapBefore: { from: prev + 1, to: year - 1 } } : {}),
    };
  });
}
