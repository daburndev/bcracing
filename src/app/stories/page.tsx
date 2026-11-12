import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getStories } from "@/lib/stories";
import { socials } from "@/content/site";
import { ui } from "@/content/en/ui";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { StoryCard } from "@/components/sections/StoryCard";
import { EmptyState } from "@/components/sections/EmptyState";

export const metadata: Metadata = pageMetadata({
  title: ui.nav.stories,
  description: "Race reports and news from B.C Racing.",
  path: "/stories",
});

const hero = {
  src: "/images/home/stories-tile.webp",
  width: 1170,
  height: 878,
  alt: "Drivers and officials on a PTRS podium",
  position: "60% 15%",
};

export default function StoriesPage() {
  const stories = getStories();
  const t = ui.pages.stories;
  const social = socials.find((s) => s.url.status === "confirmed");
  const cta =
    social && social.url.status === "confirmed"
      ? { label: t.followCta(social.name), href: social.url.value }
      : { label: t.emptyCta, href: "/team" };

  return (
    <>
      <PageHero eyebrow={ui.pages.eyebrow} title={ui.nav.stories} image={{ wide: hero, square: hero }} />
      {stories.length > 0 ? (
        // Seams come from each card's own edges, so a part-filled last row stays clean.
        <ul className="grid md:grid-cols-2 lg:grid-cols-3">
          {stories.map(({ meta }) => (
            <li key={meta.slug} className="border-b border-bc-seam md:border-r">
              <StoryCard story={meta} />
            </li>
          ))}
        </ul>
      ) : (
        <Container>
          <EmptyState title={t.emptyTitle} body={t.emptyBody} cta={cta} />
        </Container>
      )}
    </>
  );
}
