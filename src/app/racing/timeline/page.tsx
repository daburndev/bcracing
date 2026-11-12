import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ui } from "@/content/en/ui";
import { pageMetadata } from "@/lib/seo";
import { formatTimelineDate, getTimeline, timelineByYear, timelineStats } from "@/lib/timeline";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { PageHero } from "@/components/sections/PageHero";
import { EmptyState } from "@/components/sections/EmptyState";
import { FactsRow } from "@/components/sections/FactsRow";
import { TimelineKicker, TimelineResult } from "@/components/sections/TimelineMeta";

const t = ui.pages.timeline;

export const metadata: Metadata = pageMetadata({
  title: t.title,
  description: "B.C Racing and founder-driver Zaw Myo Paing: milestones and results since the 2016 international debut.",
  path: "/racing/timeline",
});

export default function TimelinePage() {
  const entries = getTimeline();
  const years = timelineByYear(entries);
  const stats = timelineStats(entries);
  const statItems = (
    [
      ["seasons", stats.seasons],
      ["events", stats.events],
      ["podiums", stats.podiums],
      ["wins", stats.wins],
      ["championships", stats.championships],
    ] as const
  )
    .filter(([, n]) => n > 0)
    .map(([k, n]) => ({ label: t.stats[k], fact: { status: "confirmed" as const, value: String(n) } }));

  return (
    <>
      <PageHero eyebrow={ui.nav.racing} title={t.title} placeholder="archive photo: early race / debut" />

      {statItems.length >= 2 && (
        <Container className="pt-16 md:pt-20">
          <FactsRow items={statItems} />
        </Container>
      )}

      <Container className="py-16 md:py-24">
        {years.length === 0 ? (
          <EmptyState title={t.empty} body={t.emptyBody} cta={{ label: ui.nav.racing, href: "/racing" }} />
        ) : (
          <div className="space-y-16 md:space-y-24">
            {years.map(({ year, items }) => (
              <section key={year} aria-labelledby={`year-${year}`} className="grid gap-6 md:grid-cols-[12rem_1fr] md:gap-12">
                <h2 id={`year-${year}`} className="type-display md:sticky md:top-24 md:self-start">
                  {year}
                </h2>
                <ol className="border-l border-bc-line">
                  {items.map((e) => (
                    <li key={e.id} id={e.id} className="relative scroll-mt-28 pb-12 pl-8 last:pb-0 md:pl-10">
                      <span aria-hidden className="absolute top-2 -left-[4.5px] size-2 rounded-full bg-bc-text" />
                      {/* Exact date only when it adds something to the year heading. */}
                      {e.date && e.date.length > 4 && (
                        <p className="mb-2 type-micro text-bc-text-muted">
                          <time dateTime={e.date}>{formatTimelineDate(e.date)}</time>
                        </p>
                      )}
                      <TimelineKicker entry={e} />
                      <h3 className="mt-3 type-title">{e.title}</h3>
                      <div className="mt-3">
                        <TimelineResult entry={e} />
                      </div>
                      {e.summary && <p className="mt-4 max-w-[60ch] type-body text-bc-text-muted">{e.summary}</p>}
                      {e.photo && (
                        <Image
                          src={e.photo.src}
                          alt={e.photo.alt}
                          width={e.photo.width}
                          height={e.photo.height}
                          sizes="(min-width: 48rem) 640px, 100vw"
                          className="mt-6 h-auto w-full max-w-160"
                        />
                      )}
                      {e.story && (
                        <Link
                          href={`/stories/${e.story}`}
                          className="mt-4 inline-block type-label text-bc-text underline decoration-1 underline-offset-4"
                        >
                          {t.readStory}
                        </Link>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        )}
      </Container>

      <Container className="border-t border-bc-line py-16 md:py-20">
        <CircleCta href="/racing" label={ui.nav.racing} />
      </Container>
    </>
  );
}
