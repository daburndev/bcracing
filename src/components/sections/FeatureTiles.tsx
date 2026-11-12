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
      <div className={`absolute inset-0 bg-bc-surface ${ZOOM}`}>
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(closest-side_at_75%_60%,var(--bc-seam),transparent)]"
        />
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes={featured ? "(min-width: 48rem) 480px, 300px" : "(min-width: 48rem) 420px, 240px"}
          className={cn(
            "absolute w-auto max-w-none",
            featured
              ? "top-[8%] right-[-8%] h-[125%] md:top-[7%] md:right-[4%] md:h-[120%] lg:right-[8%]"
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
                featured ? "min-h-80 items-end md:h-[28rem] md:items-center lg:h-[32rem]" : "min-h-28 items-center md:h-75",
              )}
            >
              <TileVisual image={tile.image} featured={featured} />
              <div aria-hidden className="absolute inset-0 scrim" />
              {!featured && (
                /* Tablet tiles are narrow, so copy reaches past the scrim's fade: add an even wash. */
                <div aria-hidden className="absolute inset-0 hidden bg-bc-bg/25 md:block lg:hidden" />
              )}
              <div
                className={cn(
                  "relative flex w-full items-center justify-between gap-4 px-gutter md:block md:px-gutter-md lg:px-gutter-lg",
                  featured ? "pt-8 pb-8" : "py-6 md:py-0",
                  leftEdge && "2xl:pl-[max(4rem,calc((100vw-90rem)/2+4rem))]",
                )}
              >
                <div>
                  {kicker && (
                    <p
                      className={cn(
                        "mb-3 max-w-[34ch] type-micro text-bc-text md:mb-4",
                        featured && "md:type-label",
                      )}
                    >
                      <FactText fact={kicker} />
                    </p>
                  )}
                  <h2 className={cn("type-title", featured ? "max-w-[12ch] md:max-w-none" : "max-w-[12ch] md:max-w-[10ch]")}>
                    {tile.title}
                  </h2>
                  <p
                    className={cn(
                      "mt-4 hidden type-body text-bc-text-muted md:line-clamp-3",
                      featured ? "max-w-[32ch]" : "max-w-[22ch] lg:max-w-[28ch]",
                    )}
                  >
                    {tile.description}
                  </p>
                </div>
                <span className="shrink-0 md:mt-6 md:block">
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
