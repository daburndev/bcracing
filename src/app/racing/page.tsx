import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { heroSlides } from "@/content/home";
import { racingProgramme } from "@/content/programme";
import { season } from "@/content/season";
import { ui } from "@/content/en/ui";
import { isPublishable, isVisible, show } from "@/lib/facts";
import { getTimeline } from "@/lib/timeline";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { FactText } from "@/components/ui/FactText";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { RacingProgrammes } from "@/components/sections/RacingProgrammes";
import { ResultsTable } from "@/components/sections/ResultsTable";

export const metadata: Metadata = pageMetadata({
  title: ui.nav.racing,
  description: ui.pages.racing.description,
  path: "/racing",
});

const SECTION = "py-20 md:py-28";

export default function RacingPage() {
  const t = ui.pages.racing;
  const programme = show(racingProgramme);
  const results = show(season.results2026);

  return (
    <>
      <PageHero eyebrow={ui.pages.eyebrow} title={ui.nav.racing} image={heroSlides[0].image} />

      {programme && (
        <>
          <section className="py-16 md:py-20">
            <Container className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
              <SectionLabel rule>{t.upcoming}</SectionLabel>
              <div>
                <h2 className="max-w-[26ch] type-statement">{t.headline}</h2>
                <p className="mt-6 max-w-[58ch] type-lead text-bc-text-muted">{programme.introduction}</p>
              </div>
            </Container>
          </section>
          <RacingProgrammes categories={programme.categories} />
        </>
      )}

      {isVisible(season.results2026) && (
        <section className={`${SECTION} border-t border-bc-line`}>
          <Container>
            <SectionHeader label={t.season2026} />
            {results ? <ResultsTable results={results} /> : <FactText fact={season.results2026} />}
          </Container>
        </section>
      )}

      {isPublishable(season.calendar2027) && (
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
