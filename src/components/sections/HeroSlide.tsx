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
        <source media="(min-width: 48rem) and (min-aspect-ratio: 1/1)" srcSet={wideSet} />
        <source srcSet={squareSet} />
        <img
          {...img}
          alt={img.alt}
          className="absolute inset-0 size-full object-cover object-[60%_50%] landscape:md:object-[70%_50%]"
        />
      </picture>
      {slide.video && (
        <HeroVideo
          mp4={slide.video.mp4}
          webm={slide.video.webm}
          // 1px shorter than the still underneath, so its first frame never counts as a new,
          // larger LCP candidate (the still stays LCP). The edge sits under the dark fade.
          className="absolute inset-x-0 top-0 h-[calc(100%-1px)] w-full"
        />
      )}
      {/* Bottom fade carries the text everywhere; landscape screens add the left scrim. */}
      <div aria-hidden className="absolute inset-0 scrim-bottom" />
      <div aria-hidden className="absolute inset-0 hidden scrim landscape:md:block" />

      {/* --hero-controls: room reserved for carousel indicators (set by CarouselControls). */}
      <div className="absolute inset-x-0 bottom-0 pb-36 md:pb-[calc(max(9rem,18svh)+var(--hero-controls,0px))]">
        <Container>
          {slide.headline && (
            <p className={`max-w-[14ch] type-display text-balance ${enter}`}>{slide.headline}</p>
          )}
          <Heading
            className={
              slide.showTagline === false
                ? "sr-only"
                : `type-subdisplay md:max-w-[60%] lg:max-w-[min(36rem,50%)] ${enter}`
            }
          >
            {slide.srPrefix && <span className="sr-only">{slide.srPrefix}</span>}
            {tagline}
          </Heading>
          {slide.showTagline !== false && !isPublishable(slide.tagline) && (
            <DevBadge kind="tbc" label="tagline — showing positioning line" className="mt-2" />
          )}
          <div
            className={`${slide.showTagline === false && !slide.headline ? "" : "mt-8 md:mt-10"} ${enter}`}
            style={{ animationDelay: "120ms" }}
          >
            <CircleCta href={slide.cta.href} label={slide.cta.label} />
          </div>
        </Container>
      </div>
    </div>
  );
}
