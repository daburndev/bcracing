import { siteMeta, socials } from "@/content/site";
import { drivers } from "@/content/drivers";
import { partners } from "@/content/partners";
import { season } from "@/content/season";
import { team } from "@/content/team";
import { siteUrl } from "@/lib/env";
import { isPublishable } from "@/lib/facts";

/** schema.org SportsTeam for the homepage. Confirmed facts only (team.md → Confirmed). */
export function TeamJsonLd() {
  const abs = (path: string) => new URL(path, siteUrl).toString();
  const athletes = drivers
    .map((d) => d.name)
    .filter(isPublishable)
    .map((n) => ({ "@type": "Person", name: n.value }));
  const sponsors = partners
    .map((p) => p.name)
    .filter(isPublishable)
    .map((n) => ({ "@type": "Organization", name: n.value }));
  const sameAs = socials.map((s) => s.url).filter(isPublishable).map((u) => u.value);

  const data = {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    name: isPublishable(team.name) ? team.name.value : siteMeta.name,
    url: abs("/"),
    logo: abs("/images/logo/icon-512.png"),
    image: abs("/images/og/og-base.jpg"),
    sport: "Motorsport",
    ...(isPublishable(team.positioning) ? { description: `${team.positioning.value}.` } : {}),
    ...(isPublishable(season.series)
      ? { memberOf: { "@type": "SportsOrganization", name: season.series.value } }
      : {}),
    ...(athletes.length ? { athlete: athletes } : {}),
    ...(isPublishable(team.people)
      ? {
          founder: team.people.value
            .filter((p) => /founder/i.test(p.role))
            .map((p) => ({ "@type": "Person", name: p.name })),
        }
      : {}),
    ...(sponsors.length ? { sponsor: sponsors } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so it can't close the script element.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
