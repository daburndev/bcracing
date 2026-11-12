import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { team, teamHero } from "@/content/team";
import { ui } from "@/content/en/ui";
import { isPublishable, isVisible } from "@/lib/facts";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { FactText } from "@/components/ui/FactText";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FactsRow } from "@/components/sections/FactsRow";

export const metadata: Metadata = pageMetadata({
  title: ui.nav.team,
  description: "Myanmar's first international professional racing team, with FIA certified drivers.",
  path: "/team",
});

export default function TeamPage() {
  const intro =
    isPublishable(team.name) && isPublishable(team.positioning) && isPublishable(team.competesIn)
      ? ui.pages.team.intro(team.name.value, team.positioning.value, team.competesIn.value)
      : null;

  return (
    <>
      <PageHero eyebrow={ui.pages.eyebrow} title={ui.nav.team} image={teamHero} />

      <section className="py-20 md:py-28">
        <Container>
          <SectionHeader label={ui.pages.team.whoWeAre} />
          {intro && <p className="max-w-[36ch] type-statement">{intro}</p>}
          {isVisible(team.distinction) && (
            <p className="mt-8 max-w-[48ch] type-label text-bc-text-muted">
              <FactText fact={team.distinction} />
            </p>
          )}
          {isVisible(team.statement) && (
            <div className="mt-10 max-w-[60ch] type-lead text-bc-text-muted">
              <FactText fact={team.statement} />
            </div>
          )}
        </Container>
      </section>

      <Container>
        <FactsRow items={team.facts} />
      </Container>

      {isVisible(team.people) && (
        <section className="py-20 md:py-28">
          <Container>
            <SectionHeader label={ui.pages.team.people} />
            <FactText
              fact={team.people}
              render={(people) => (
                <ul className="grid gap-px bg-bc-line sm:grid-cols-2 lg:grid-cols-3">
                  {people.map((p) => (
                    <li key={p.name} className="bg-bc-bg py-6 pr-6">
                      <p className="type-title">{p.name}</p>
                      <p className="mt-2 type-label text-bc-text-muted">{p.role}</p>
                    </li>
                  ))}
                </ul>
              )}
            />
          </Container>
        </section>
      )}

      <Container className="py-20 md:py-28">
        <CircleCta href="/drivers" label={ui.pages.team.next} />
      </Container>
    </>
  );
}
