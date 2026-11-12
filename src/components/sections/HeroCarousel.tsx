import type { HeroSlide as Slide } from "@/content/home";
import { ui } from "@/content/en/ui";
import { HeroSlide } from "./HeroSlide";
import { CarouselControls } from "./CarouselControls";

const FRAME = "relative w-full overflow-hidden bg-bc-bg aspect-[15/17] md:aspect-[2/1] md:min-h-104 lg:aspect-[36/11]";

/**
 * Hero: 1–4 slides. One slide renders as static HTML (no indicators, no autoplay, no JS).
 * Two or more hand the server-rendered slides to the client controls.
 */
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  if (slides.length === 0) return null;
  if (slides.length === 1) {
    return (
      <section aria-label={ui.home.heroLabel} className={`group ${FRAME}`} data-active="true">
        <HeroSlide slide={slides[0]} first />
      </section>
    );
  }
  return (
    <CarouselControls className={FRAME} count={Math.min(slides.length, 4)}>
      {slides.slice(0, 4).map((slide, i) => (
        <HeroSlide key={slide.id} slide={slide} first={i === 0} />
      ))}
    </CarouselControls>
  );
}
