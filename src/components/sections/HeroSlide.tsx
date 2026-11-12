import { getImageProps } from "next/image";
import type { HeroSlide as Slide } from "@/content/home";
import { isPublishable } from "@/lib/facts";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { DevBadge } from "@/components/ui/DevBadge";
import { HeroVideo } from "./HeroVideo";

/** Headline with one word in the Myanmar flag bands; plain text when no word is set. */
function FlagWord({ text, word }: { text: string; word?: string }) {
  const i = word ? text.toLowerCase().indexOf(word.toLowerCase()) : -1;
  if (!word || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-flag-mm">{text.slice(i, i + word.length)}</span>
      {text.slice(i + word.length)}
    </>
  );
}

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
  } = getImageProps({
    ...common,
    src: wide.src,
    width: wide.width,
    height: wide.height,
  });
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
  const tagline = isPublishable(slide.tagline)
    ? slide.tagline.value
    : slide.taglineFallback;
  const enter = "motion-safe:group-data-[active=true]:animate-hero-in";

  return (
    <div className="relative h-full">
      <picture>
        <source
          media="(min-width: 48rem) and (min-aspect-ratio: 1/1)"
          srcSet={wideSet}
        />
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
      <div
        aria-hidden
        className="absolute inset-0 hidden scrim landscape:md:block"
      />

      {/* --hero-controls: room reserved for carousel indicators (set by CarouselControls). */}
      <div className="absolute inset-x-0 bottom-0 pb-36 md:pb-[calc(max(9rem,18svh)+var(--hero-controls,0px))]">
        <Container>
          <div className="relative isolate">
            {/* Soft dark pool behind the text only — keeps the footage bright elsewhere but holds
                the flag colours (red is the darkest band) above 3:1 on the brightest frames. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-x-16 -top-20 -bottom-12 -z-10 bg-[radial-gradient(95%_95%_at_28%_55%,rgb(10_10_10/0.97),rgb(10_10_10/0.78)_55%,rgb(10_10_10/0)_100%)] lg:bg-[radial-gradient(70%_80%_at_18%_55%,rgb(10_10_10/0.92),rgb(10_10_10/0.6)_45%,rgb(10_10_10/0)_100%)]"
            />
            {slide.headline && (
              <p className={`max-w-[14ch] type-display text-balance ${enter}`}>
                <FlagWord text={slide.headline} word={slide.headlineFlagWord} />
              </p>
            )}
            <Heading
              className={
                slide.showTagline === false
                  ? "sr-only"
                  : `type-subdisplay md:max-w-[60%] lg:max-w-[min(36rem,50%)] ${enter}`
              }
            >
              {slide.srPrefix && (
                <span className="sr-only">{slide.srPrefix}</span>
              )}
              {tagline}
            </Heading>
            {slide.showTagline !== false && !isPublishable(slide.tagline) && (
              <DevBadge
                kind="tbc"
                label="tagline — showing positioning line"
                className="mt-2"
              />
            )}
            <div
              className={`${slide.showTagline === false && !slide.headline ? "" : "mt-8 md:mt-10"} ${enter}`}
              style={{ animationDelay: "120ms" }}
            >
              <CircleCta href={slide.cta.href} label={slide.cta.label} />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
