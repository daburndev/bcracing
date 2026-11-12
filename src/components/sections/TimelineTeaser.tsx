import Link from "next/link";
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
function Marker({ items }: { items: TimelineEntry[] }) {
  const title = items.some(isTitle);
  const podium = items.some((e) => isPodium(e) || e.type === "milestone");
  return (
    <span
      aria-hidden
      className={cn(
        "absolute -top-[5px] left-0 block size-[9px] rounded-full border border-bc-text",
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
export function TimelineTeaser({ years, stats }: { years: TimelineYear[]; stats: { events: number; podiums: number; championships: number } }) {
  if (years.length === 0) return null;
  return (
    <section aria-labelledby="journey-label" className="border-y border-bc-seam bg-bc-bg py-16 md:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div>
            <SectionLabel as="h2" rule>
              <span id="journey-label">{t.label}</span>
            </SectionLabel>
            <p className="mt-5 type-label text-bc-text">{t.summary(stats.events, stats.podiums, stats.championships)}</p>
          </div>
          <div className="hidden md:block">
            <CircleCta href="/racing/timeline" label={t.cta} />
          </div>
        </div>
      </Container>

      {/* Rail: scrolls sideways below lg, fits the container from lg. */}
      <div className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden" tabIndex={0} aria-label={t.swipe}>
        <ol className="mx-auto flex w-max snap-x snap-mandatory px-gutter pt-3 md:px-gutter-md lg:w-full lg:max-w-site lg:px-gutter-lg">
          {years.map(({ year, items, gapBefore }) => (
            <li key={year} className="flex shrink-0 snap-start scroll-ml-gutter lg:min-w-0 lg:flex-1 lg:shrink">
              {gapBefore && (
                <div aria-label={`${gapBefore.from}–${gapBefore.to}: ${t.noEvents}`} className="relative w-14 shrink-0 border-t border-dashed border-bc-grey-500 lg:w-16">
                  <span className="absolute top-3 left-0 type-micro text-bc-grey-500">
                    {gapBefore.from}–{String(gapBefore.to).slice(2)}
                  </span>
                </div>
              )}
              <Link
                href={`/racing/timeline#year-${year}`}
                className="group relative block w-40 border-t border-bc-line pt-7 pr-4 md:w-44 lg:w-auto lg:min-w-0 lg:flex-1"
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
      </div>

      <Container className="mt-10 md:hidden">
        <CircleCta href="/racing/timeline" label={t.cta} />
      </Container>
    </section>
  );
}
