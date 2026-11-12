import Image from "next/image";
import Link from "next/link";
import type { FeatureTile, TileImage } from "@/content/home";
import { isVisible } from "@/lib/facts";
import { cn } from "@/lib/cn";
import { CircleArrow } from "@/components/ui/CircleCta";
import { FactText } from "@/components/ui/FactText";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

const ZOOM =
  "transition-transform duration-600 ease-out-soft motion-safe:group-hover:scale-[1.03]";

function TileVisual({ image, featured }: { image: TileImage; featured: boolean }) {
  if (image.kind === "placeholder") {
    return (
      <div className={`absolute inset-0 ${ZOOM}`}>
        <PhotoPlaceholder description={image.description} className="size-full" />
      </div>
    );
  }
  if (image.kind === "cutout") {
    // Portrait cut-out on the raised surface. Featured: head to waist with room to breathe;
    // standard tiles: head and shoulders.
    return (
      // Featured: background stays still; only the logo and the driver grow on hover/focus.
      <div className={cn("absolute inset-0 bg-bc-surface", !featured && ZOOM)}>
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(closest-side_at_72%_55%,var(--bc-lift),transparent)]"
        />
        {featured && (
          // BC monogram behind the driver, in its own colours (logo use of yellow).
          <Image
            src="/images/logo/monogram-full.png"
            alt=""
            width={800}
            height={402}
            sizes="(min-width: 48rem) 720px, 440px"
            className="absolute top-[40%] right-[-18%] w-[118%] max-w-none transition-[scale] duration-700 ease-out-soft motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06] md:top-1/2 md:right-[2%] md:w-[56%] md:max-w-[46rem] md:-translate-y-1/2 lg:right-[4%]"
          />
        )}
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes={featured ? "(min-width: 48rem) 480px, 300px" : "(min-width: 48rem) 420px, 240px"}
          className={cn(
            "absolute w-auto max-w-none",
            featured
              ? "top-[32%] right-[-10%] h-[92%] origin-[50%_80%] transition-[scale] duration-700 ease-out-soft motion-safe:group-hover:scale-[1.06] motion-safe:group-focus-visible:scale-[1.06] md:top-[7%] md:right-[4%] md:h-[120%] lg:right-[8%]"
              : "top-[6%] right-[-4%] h-[300%] md:top-[7%] md:right-[-30%] md:h-[150%] lg:right-[-12%] lg:h-[175%]",
          )}
        />
      </div>
    );
  }
  return (
    <Image
      src={image.src}
      alt=""
      fill
      sizes={featured ? "100vw" : "(min-width: 64rem) 34vw, (min-width: 48rem) 50vw, 100vw"}
      className={`object-cover ${ZOOM}`}
      style={{ objectPosition: image.position ?? "right center" }}
    />
  );
}

/**
 * Edge-to-edge tiles. A featured tile (Our Drivers) leads full width; the rest sit three
 * across from lg, two + one wide at md, stacked rows on mobile. Whole tile is the link.
 */
export function FeatureTiles({ tiles }: { tiles: FeatureTile[] }) {
  const standard = tiles.filter((t) => !t.featured);
  const oddAtMd = standard.length % 2 === 1;

  return (
    <ul className="grid grid-cols-1 gap-px bg-bc-seam md:grid-cols-2 lg:grid-cols-3">
      {tiles.map((tile) => {
        const featured = !!tile.featured;
        const index = standard.indexOf(tile);
        const lastAtMd = !featured && oddAtMd && index === standard.length - 1;
        // Left-most tile of each row lines up with the 1440 container on wide screens.
        const leftEdge = featured || index % 3 === 0;
        const kicker = tile.kicker && isVisible(tile.kicker) ? tile.kicker : null;

        return (
          <li
            key={tile.href}
            className={cn(featured && "md:col-span-2 lg:col-span-3", lastAtMd && "md:col-span-2 lg:col-span-1")}
          >
            <Link
              href={tile.href}
              className={cn(
                "group relative flex overflow-hidden bg-bc-bg focus-visible:outline-none",
                featured ? "h-[33rem] items-stretch md:h-[28rem] md:items-center lg:h-[32rem]" : "h-56 items-end md:h-75 md:items-center",
              )}
            >
              <TileVisual image={tile.image} featured={featured} />
              <div aria-hidden className={cn("absolute inset-0 scrim", !featured && "hidden md:block")} />
              <div
                aria-hidden
                className={cn("absolute inset-0 md:hidden", featured ? "scrim-tile-top" : "scrim-tile-bottom")}
              />
              {!featured && (
                /* Standard tiles are narrow (half or third width), so copy reaches past the scrim's fade: add an even wash. */
                <div aria-hidden className="absolute inset-0 hidden bg-bc-bg/10 md:block" />
              )}
              <div
                className={cn(
                  "relative flex w-full justify-between gap-4 px-gutter md:block md:px-gutter-md lg:px-gutter-lg",
                  featured ? "flex-col pt-8 pb-8" : "items-end pb-6 md:py-0",
                  leftEdge && "2xl:pl-[max(4rem,calc((100vw-90rem)/2+4rem))]",
                )}
              >
                <div>
                  <h2 className={cn("type-title", featured ? "max-w-[12ch] md:max-w-none" : "max-w-[12ch] md:max-w-[10ch]")}>
                    {tile.title}
                  </h2>
                  {tile.subtitle && isVisible(tile.subtitle) && (
                    <p className="mt-2 type-title-light text-bc-text md:mt-3">
                      <FactText fact={tile.subtitle} />
                    </p>
                  )}
                  {/* Small lines under the title share one style: Syncopate micro caps, white. */}
                  {kicker && (
                    <p
                      className={cn(
                        "mt-3 max-w-[34ch] text-bc-text",
                        featured
                          ? "mt-4 font-display text-base leading-snug tracking-[0.08em] text-balance uppercase md:mt-3 md:type-micro"
                          : "type-micro",
                      )}
                    >
                      <FactText
                        fact={kicker}
                        render={(text) => {
                          const hl = tile.kickerHighlight;
                          const i = hl ? text.toLowerCase().indexOf(hl.toLowerCase()) : -1;
                          if (!hl || i < 0) return text;
                          return (
                            <>
                              {text.slice(0, i)}
                              <span className="text-logo-gradient">{text.slice(i, i + hl.length)}</span>
                              {text.slice(i + hl.length)}
                            </>
                          );
                        }}
                      />
                    </p>
                  )}
                  {tile.description && (
                    <p className="mt-3 hidden max-w-[34ch] type-micro text-bc-text md:line-clamp-3">{tile.description}</p>
                  )}
                  {tile.logos && tile.logos.length > 0 && (
                    <ul className="mt-4 flex items-center gap-3">
                      {tile.logos.map((logo) => (
                        <li key={logo.src}>
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            width={logo.width}
                            height={logo.height}
                            sizes="120px"
                            className={cn(
                              "w-auto",
                              logo.treatment === "screen" ? "h-4 mix-blend-screen md:h-5" : "h-6 md:h-7",
                            )}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className={cn("shrink-0 md:mt-6 md:block", featured && "self-start")}>
                  <CircleArrow size="sm" />
                </span>
              </div>
              {/* Focus ring on its own top layer: an outline on the link paints under the image layers. */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 outline-offset-[-4px] outline-bc-yellow group-focus-visible:outline-2 group-focus-visible:outline-solid"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
