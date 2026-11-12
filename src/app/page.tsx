import { heroSlides, featureTiles, type FeatureTile } from "@/content/home";
import { partners } from "@/content/partners";
import { getStories } from "@/lib/stories";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { FeatureTiles } from "@/components/sections/FeatureTiles";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { Reveal } from "@/components/ui/Reveal";
import { TeamJsonLd } from "@/components/seo/TeamJsonLd";
import { TimelineTeaser } from "@/components/sections/TimelineTeaser";
import { isDev } from "@/lib/env";
import { MIN_LANDING_YEARS, timelineStats, timelineYears } from "@/lib/timeline";

/** The Latest Stories tile shows the newest story's cover when it has one. */
function withNewestCover(tiles: FeatureTile[]): FeatureTile[] {
  const newest = getStories()[0]?.meta;
  if (!newest?.cover) return tiles;
  return tiles.map((t) =>
    t.href === "/stories"
      ? { ...t, image: { kind: "photo", src: newest.cover!, width: 1600, height: 900, position: "center" } }
      : t,
  );
}

export default function Home() {
  const tiles = withNewestCover(featureTiles);
  const lead = tiles.filter((t) => t.featured);
  const rest = tiles.filter((t) => !t.featured);
  const years = timelineYears();
  const showJourney = isDev || years.length >= MIN_LANDING_YEARS;
  return (
    <>
      <TeamJsonLd />
      <HeroCarousel slides={heroSlides} />
      {/* Scroll-cue target; kept outside Reveal so its fade-in offset can't shift the landing point. */}
      <div id="explore" className="scroll-mt-header">
        <Reveal>
          <FeatureTiles tiles={lead} />
        </Reveal>
      </div>
      {showJourney && (
        <Reveal>
          <TimelineTeaser years={years} stats={timelineStats()} />
        </Reveal>
      )}
      <Reveal>
        <FeatureTiles tiles={rest} />
      </Reveal>
      <Reveal>
        <PartnersStrip partners={partners} />
      </Reveal>
    </>
  );
}
