import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TimelineEntry } from "@/content/timeline";
import type { TimelineYear } from "@/lib/timeline";
import { ui } from "@/content/en/ui";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { DevBadge } from "@/components/ui/DevBadge";
import { SectionLabel } from "@/components/ui/SectionLabel";

const t = ui.pages.timeline;

const place = (e: TimelineEntry) => Number(e.result?.position?.replace(/\D/g, "")) || Infinity;
const isTitle = (e: TimelineEntry) => e.type === "championship";
const isPodium = (e: TimelineEntry) => place(e) <= 3;

/** Dot on the track: ring = title year, filled = podium year, outline = racing year. */
function Marker({ items, centered = false }: { items: TimelineEntry[]; centered?: boolean }) {
  const title = items.some(isTitle);
  const podium = items.some((e) => isPodium(e) || e.type === "milestone");
  return (
    <span
      aria-hidden
      className={cn(
        "absolute -top-[5px] left-0 block size-[9px] rounded-full border border-bc-text",
        centered && "-translate-x-1/2",
        podium ? "bg-bc-text" : "bg-bc-bg",
        title && "-top-[9px] size-[17px] border-2 bg-bc-bg ring-4 ring-bc-bg after:absolute after:inset-[3px] after:rounded-full after:bg-bc-text",
      )}
    />
  );
}

/** The year's standout: a title, else the best finish, else a milestone. */
function standout(items: TimelineEntry[]) {
  return [...items].sort((x, y) => Number(isTitle(y)) - Number(isTitle(x)) || place(x) - place(y))[0];
}

/** Compact year column body: result tags, then the standout's name. */
function YearSummary({ items }: { items: TimelineEntry[] }) {
  const best = standout(items);
  const tags = items
    .filter((e) => e.type !== "milestone")
    .map((e) => ({ id: e.id, text: isTitle(e) ? "Title" : (e.result?.position ?? ""), strong: isTitle(e) || isPodium(e) }));
  const pending = items.find((e) => e.status !== "confirmed");
  return (
    <>
      {tags.length > 0 && (
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-display text-xs font-bold tracking-[0.06em] uppercase">
          {tags.map((tg) => (
            <span key={tg.id} className={tg.strong ? "text-bc-text" : "text-bc-grey-400"}>
              {tg.text}
            </span>
          ))}
        </p>
      )}
      <p className="mt-2 line-clamp-2 type-micro leading-snug text-bc-text-muted">
        {(best.shortTitle ?? best.title).replace(/\s+—\s+(Champion|Winner)$/i, "")}
      </p>
      {pending && <DevBadge kind={pending.status === "observed" ? "observed" : "tbc"} label={pending.tbc} className="mt-2" />}
    </>
  );
}

/**
 * Landing "Our journey": every racing year on one track, oldest → newest. Desktop fits all
 * years across the width (quiet years compressed to a dashed stretch); smaller screens swipe.
 */
type Stats = { events: number; podiums: number; championships: number };

/** Three headline numbers — the takeaway first for scanners (mobile/tablet). */
function StatBlock({ stats }: { stats: Stats }) {
  const items = [
    [stats.events, t.stats.events],
    [stats.podiums, t.stats.podiums],
    [stats.championships, stats.championships === 1 ? "Title" : t.stats.championships],
  ].filter(([n]) => Number(n) > 0) as [number, string][];
  return (
    <dl className="grid grid-cols-3 border-y border-bc-line">
      {items.map(([n, label], i) => (
        <div key={label} className={cn("flex flex-col-reverse gap-2 py-5", i > 0 && "border-l border-bc-line pl-4")}>
          <dt className="type-label text-bc-text-muted">{label}</dt>
          <dd className="type-stat">{n}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Mobile/tablet: a vertical, newest-first list with large readable text and no motion —
 * written for a 35–55 audience scanning on phones (Ronald, 2026-11-12).
 */
function JourneyList({ years }: { years: TimelineYear[] }) {
  const newestFirst = [...years].reverse();
  return (
    <ol className="relative mt-10 border-l border-bc-line">
      {newestFirst.map(({ year, items, gapBefore }) => (
        <Fragment key={year}>
          <li className="relative">
            <Link href={`/racing/timeline#year-${year}`} className="group grid grid-cols-[4.75rem_1fr] gap-x-3 py-4 pl-6">
              <span className="absolute top-[1.55rem] -left-[0.5px]">
                <Marker items={items} centered />
              </span>
              <span className="font-display text-xl leading-tight font-bold">
                <time dateTime={String(year)}>{year}</time>
              </span>
              <ul className="space-y-2 pt-0.5">
                {[...items].sort((x, y) => Number(isTitle(y)) - Number(isTitle(x)) || place(x) - place(y)).map((e) => (
                  <li key={e.id} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2">
                    <span className="font-display text-sm font-bold">
                      {e.type === "milestone" ? "—" : (e.result?.position ?? "")}
                    </span>
                    <span
                      className={cn(
                        "font-body text-[0.9375rem] leading-snug",
                        isTitle(e) ? "font-medium text-bc-text" : isPodium(e) ? "text-bc-text" : "text-bc-text-muted",
                      )}
                    >
                      {e.shortTitle ?? e.title}
                      {e.status !== "confirmed" && (
                        <DevBadge kind={e.status === "observed" ? "observed" : "tbc"} label={e.tbc} className="ml-2" />
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Link>
          </li>
          {gapBefore && (
            <li aria-label={`${gapBefore.from}–${gapBefore.to}: ${t.noEvents}`} className="relative -ml-px border-l border-dashed border-bc-grey-500 py-3 pl-6">
              <span className="type-label text-bc-grey-400">
                {gapBefore.from}–{gapBefore.to}
              </span>
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  );
}

/**
 * Landing "Our journey". Desktop (lg+): every racing year on one horizontal track.
 * Below lg: headline numbers, then a vertical newest-first list.
 */
export function TimelineTeaser({ years, stats }: { years: TimelineYear[]; stats: Stats }) {
  if (years.length === 0) return null;
  return (
    <section aria-labelledby="journey-label" className="border-y border-bc-seam bg-bc-bg py-16 md:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <div>
            <SectionLabel as="h2" rule>
              <span id="journey-label">{t.label}</span>
            </SectionLabel>
            <p className="mt-5 hidden type-label text-bc-text lg:block">
              {t.summary(stats.events, stats.podiums, stats.championships)}
            </p>
          </div>
          <div className="hidden lg:block">
            <CircleCta href="/racing/timeline" label={t.cta} />
          </div>
        </div>

        <div className="lg:hidden">
          <StatBlock stats={stats} />
          <JourneyList years={years} />
          <Link
            href="/racing/timeline"
            className="mt-10 flex min-h-14 w-full items-center justify-between border border-bc-text px-6 type-label text-bc-text transition-tint hover:bg-bc-text hover:text-bc-bg"
          >
            {t.cta}
            <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
          </Link>
        </div>
      </Container>

      {/* Desktop track: all years fit the container width. */}
      <ol className="mx-auto hidden w-full max-w-site px-gutter-lg pt-3 lg:flex">
        {years.map(({ year, items, gapBefore }) => (
          <li key={year} className="flex min-w-0 flex-1">
            {gapBefore && (
              <div
                aria-label={`${gapBefore.from}–${gapBefore.to}: ${t.noEvents}`}
                className="relative w-16 shrink-0 border-t border-dashed border-bc-grey-500"
              >
                <span className="absolute top-3 left-0 type-micro text-bc-grey-500">
                  {gapBefore.from}–{String(gapBefore.to).slice(2)}
                </span>
              </div>
            )}
            <Link
              href={`/racing/timeline#year-${year}`}
              className="group relative block min-w-0 flex-1 border-t border-bc-line pt-7 pr-4"
            >
              <Marker items={items} />
              <p className="type-title transition-colors group-hover:text-bc-text-muted">
                <time dateTime={String(year)}>{year}</time>
              </p>
              <YearSummary items={items} />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
