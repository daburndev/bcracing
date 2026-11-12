import { heroSlides, featureTiles } from "@/content/home";
import { partners } from "@/content/partners";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { FeatureTiles } from "@/components/sections/FeatureTiles";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { Reveal } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <HeroCarousel slides={heroSlides} />
      <Reveal>
        <FeatureTiles tiles={featureTiles} />
      </Reveal>
      <Reveal>
        <PartnersStrip partners={partners} />
      </Reveal>
    </>
  );
}
