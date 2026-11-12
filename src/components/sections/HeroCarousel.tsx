import type { HeroSlide as Slide } from "@/content/home";
import { ui } from "@/content/en/ui";
import { HeroSlide } from "./HeroSlide";
import { CarouselControls } from "./CarouselControls";

/** First screen: full viewport (header overlays below xl; sits above it from xl). */
const FRAME =
  "relative w-full overflow-hidden bg-bc-bg h-svh min-h-[36rem] max-h-[68rem] xl:h-[calc(100svh-var(--spacing-header))]";

/** Thin animated line at the bottom centre that invites the scroll; links to the next section. */
function ScrollCue() {
  return (
    <a
      href="#explore"
      aria-label={ui.home.scrollAria}
      className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-bc-text md:bottom-8"
    >
      <span className="type-micro text-bc-text-muted">{ui.home.scroll}</span>
      <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-bc-line">
        <span className="absolute inset-0 bg-bc-text motion-safe:animate-scroll-cue" />
      </span>
    </a>
  );
}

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
        <ScrollCue />
      </section>
    );
  }
  return (
    <CarouselControls className={FRAME} count={Math.min(slides.length, 4)} cue={<ScrollCue />}>
      {slides.slice(0, 4).map((slide, i) => (
        <HeroSlide key={slide.id} slide={slide} first={i === 0} />
      ))}
    </CarouselControls>
  );
}
