import { getImageProps } from "next/image";
import type { HeroSlide as Slide } from "@/content/home";
import { isPublishable } from "@/lib/facts";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { DevBadge } from "@/components/ui/DevBadge";
import { HeroVideo } from "./HeroVideo";

type Props = {
  slide: Slide;
  /** First slide: eager, high-priority image and the page's h1. */
  first: boolean;
};

/**
 * One hero slide. Mobile: square crop on top fading into --bc-bg, text below.
 * ≥ md: wide crop, left scrim, text vertically centred. Text animates in when the
 * wrapping `group` element has data-active="true".
 */
export function HeroSlide({ slide, first }: Props) {
  const { wide, square } = slide.image;
  const common = { alt: wide.alt, sizes: "100vw" };
  const {
    props: { srcSet: wideSet },
  } = getImageProps({ ...common, src: wide.src, width: wide.width, height: wide.height });
  const {
    props: { srcSet: squareSet, ...img },
  } = getImageProps({
    ...common,
    src: square.src,
    width: square.width,
    height: square.height,
    loading: first ? "eager" : "lazy",
    fetchPriority: first ? "high" : "auto",
  });

  const Heading = first ? "h1" : "p";
  const tagline = isPublishable(slide.tagline) ? slide.tagline.value : slide.taglineFallback;
  const enter = "motion-safe:group-data-[active=true]:animate-hero-in";

  return (
    <div className="relative h-full">
      <picture>
        <source media="(min-width: 48rem)" srcSet={wideSet} />
        <source srcSet={squareSet} />
        <img
          {...img}
          alt={img.alt}
          className="absolute inset-x-0 top-0 h-[78%] w-full object-cover md:h-full md:object-[70%_50%]"
        />
      </picture>
      {slide.video && (
        <HeroVideo
          mp4={slide.video.mp4}
          webm={slide.video.webm}
          // 1px shorter than the still underneath, so its first frame never counts as a new,
          // larger LCP candidate (the still stays LCP). The edge sits under the dark fade.
          className="absolute inset-x-0 top-0 h-[calc(78%-1px)] w-full md:h-[calc(100%-1px)]"
        />
      )}
      <div aria-hidden className="absolute inset-0 scrim-bottom md:hidden" />
      <div aria-hidden className="absolute inset-0 hidden scrim md:block" />

      {/* --hero-controls: room reserved for carousel indicators (set by CarouselControls). */}
      <div className="absolute inset-x-0 bottom-0 pb-14 md:inset-y-0 md:flex md:items-center md:pb-[var(--hero-controls,0px)]">
        <Container>
          {slide.headline && (
            <p className={`mb-1 type-display ${enter}`}>{slide.headline}</p>
          )}
          <Heading className={`type-subdisplay md:max-w-[60%] lg:max-w-[min(36rem,50%)] ${enter}`}>
            {slide.srPrefix && <span className="sr-only">{slide.srPrefix}</span>}
            {tagline}
          </Heading>
          {!isPublishable(slide.tagline) && (
            <DevBadge kind="tbc" label="tagline — showing positioning line" className="mt-2" />
          )}
          <div className={`mt-8 md:mt-10 ${enter}`} style={{ animationDelay: "120ms" }}>
            <CircleCta href={slide.cta.href} label={slide.cta.label} />
          </div>
        </Container>
      </div>
    </div>
  );
}
