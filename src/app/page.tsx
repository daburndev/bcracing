import { heroSlides, featureTiles, type FeatureTile } from "@/content/home";
import { partners } from "@/content/partners";
import { getStories } from "@/lib/stories";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { FeatureTiles } from "@/components/sections/FeatureTiles";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { Reveal } from "@/components/ui/Reveal";
import { TeamJsonLd } from "@/components/seo/TeamJsonLd";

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
  return (
    <>
      <TeamJsonLd />
      <HeroCarousel slides={heroSlides} />
      {/* Scroll-cue target; kept outside Reveal so its fade-in offset can't shift the landing point. */}
      <div id="explore" className="scroll-mt-header">
        <Reveal>
          <FeatureTiles tiles={withNewestCover(featureTiles)} />
        </Reveal>
      </div>
      <Reveal>
        <PartnersStrip partners={partners} />
      </Reveal>
    </>
  );
}
