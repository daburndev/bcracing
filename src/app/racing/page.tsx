import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { heroSlides } from "@/content/home";
import { team } from "@/content/team";
import { car } from "@/content/car";
import { season } from "@/content/season";
import { ui } from "@/content/en/ui";
import { isPublishable, isVisible, show } from "@/lib/facts";
import { getTimeline } from "@/lib/timeline";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { FactText } from "@/components/ui/FactText";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { SpecTable } from "@/components/sections/SpecTable";
import { ResultsTable } from "@/components/sections/ResultsTable";

export const metadata: Metadata = pageMetadata({
  title: ui.nav.racing,
  description: "B.C Racing's programme in the PT Maxnitron Racing Series (PTRS), Thailand's circuit racing series.",
  path: "/racing",
});

const SECTION = "py-20 md:py-28";

export default function RacingPage() {
  const t = ui.pages.racing;
  const results = show(season.results2026);

  return (
    <>
      <PageHero eyebrow={ui.pages.eyebrow} title={ui.nav.racing} image={heroSlides[0].image} />

      <section className={SECTION}>
        <Container>
          <SectionHeader label={t.series} />
          {isVisible(season.series) ? (
            <p className="type-title">
              <FactText fact={season.series} />
            </p>
          ) : (
            isPublishable(team.competesIn) && (
              <p className="max-w-[36ch] type-statement">
                {t.competingIn(team.competesIn.value)}
              </p>
            )
          )}
          {isVisible(season.seriesAbout) && (
            <div className="mt-8 max-w-[60ch] type-lead text-bc-text-muted">
              <FactText fact={season.seriesAbout} />
            </div>
          )}
        </Container>
      </section>

      {isVisible(car.name) && (
        <section className={`${SECTION} border-t border-bc-line`}>
          <Container>
            <SectionHeader label={t.car} />
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src="/images/racing/car-tile.webp"
                  alt="The car on track"
                  fill
                  sizes="(min-width: 64rem) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                {isVisible(car.number) && (
                  <p className="type-numeral">
                    <FactText fact={car.number} />
                  </p>
                )}
                <p className="mt-6 type-title">
                  <FactText fact={car.name} />
                </p>
                <div className="mt-10">
                  <SpecTable rows={car.spec} />
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {isVisible(season.results2026) && (
        <section className={`${SECTION} border-t border-bc-line`}>
          <Container>
            <SectionHeader label={t.season2026} />
            {results ? <ResultsTable results={results} /> : <FactText fact={season.results2026} />}
          </Container>
        </section>
      )}

      {isVisible(season.calendar2027) && (
        <section className={`${SECTION} border-t border-bc-line`}>
          <Container>
            <SectionHeader label={t.calendar2027} />
            <FactText
              fact={season.calendar2027}
              render={(rounds) => rounds.map((r) => `${r.round}: ${r.circuit}, ${r.dates}`).join(" · ")}
            />
          </Container>
        </section>
      )}

      <Container className="flex flex-wrap gap-x-12 gap-y-8 border-t border-bc-line py-20 md:py-28">
        {getTimeline().length > 0 && <CircleCta href="/racing/timeline" label={ui.pages.timeline.fromRacing} />}
        <CircleCta href="/stories" label={t.next} />
      </Container>
    </>
  );
}
