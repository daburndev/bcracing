import Link from "next/link";
import type { TimelineEntry } from "@/content/timeline";
import { ui } from "@/content/en/ui";
import { formatTimelineDate } from "@/lib/timeline";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TimelineKicker, TimelineResult } from "./TimelineMeta";

const t = ui.pages.timeline;

/**
 * Landing "Our journey": highlights on a hairline, oldest → newest.
 * Desktop: horizontal line with dots; mobile: vertical line down the left.
 */
export function TimelineTeaser({ entries }: { entries: TimelineEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby="journey-label" className="py-20 md:py-28">
      <Container>
        <div className="mb-12 flex items-end justify-between gap-6 md:mb-16">
          <SectionLabel as="h2" rule>
            <span id="journey-label">{t.label}</span>
          </SectionLabel>
          <div className="hidden md:block">
            <CircleCta href="/racing/timeline" label={t.cta} />
          </div>
        </div>

        <ol
          className="relative grid gap-10 border-l border-bc-line pl-8 md:grid-flow-col md:auto-cols-fr md:gap-8 md:border-t md:border-l-0 md:pt-10 md:pl-0"
        >
          {entries.map((e) => (
            <li key={e.id} className="relative">
              {/* Dot on the line: left edge on mobile, top edge on desktop. */}
              <span
                aria-hidden
                className="absolute top-2 -left-[calc(2rem+4.5px)] size-2 rounded-full bg-bc-text md:-top-[calc(2.5rem+4.5px)] md:left-0"
              />
              <Link href={`/racing/timeline#${e.id}`} className="group block">
                <p className="type-stat">
                  <time dateTime={e.date}>{formatTimelineDate(e.date?.slice(0, 4))}</time>
                </p>
                <div className="mt-3">
                  <TimelineKicker entry={e} />
                </div>
                <p className="mt-3 max-w-[22ch] type-label text-bc-text underline-offset-4 group-hover:underline">
                  {e.title}
                </p>
                <div className="mt-2">
                  <TimelineResult entry={e} />
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-12 md:hidden">
          <CircleCta href="/racing/timeline" label={t.cta} />
        </div>
      </Container>
    </section>
  );
}
