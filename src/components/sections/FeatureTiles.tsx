import Image from "next/image";
import Link from "next/link";
import type { FeatureTile, TileImage } from "@/content/home";
import { cn } from "@/lib/cn";
import { CircleArrow } from "@/components/ui/CircleCta";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

const ZOOM =
  "transition-transform duration-600 ease-out-soft motion-safe:group-hover:scale-[1.03]";

function TileVisual({ image }: { image: TileImage }) {
  if (image.kind === "placeholder") {
    return (
      <div className={`absolute inset-0 ${ZOOM}`}>
        <PhotoPlaceholder description={image.description} className="size-full" />
      </div>
    );
  }
  if (image.kind === "cutout") {
    // Portrait cut-out: head and shoulders on the right, on the raised surface.
    return (
      <div className={`absolute inset-0 bg-bc-surface ${ZOOM}`}>
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          sizes="(min-width: 48rem) 420px, 240px"
          className="absolute top-[6%] right-[-4%] h-[300%] w-auto max-w-none md:top-[7%] md:right-[-30%] md:h-[150%] lg:right-[-12%] lg:h-[175%]"
        />
      </div>
    );
  }
  return (
    <Image
      src={image.src}
      alt=""
      fill
      sizes="(min-width: 48rem) 50vw, 100vw"
      className={`object-cover ${ZOOM}`}
      style={{ objectPosition: image.position ?? "right center" }}
    />
  );
}

/** 2×2 edge-to-edge tiles from md; stacked 112px rows below. Whole tile is the link. */
export function FeatureTiles({ tiles }: { tiles: FeatureTile[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px bg-bc-seam md:grid-cols-2">
      {tiles.map((tile, i) => (
        <li key={tile.href}>
          <Link
            href={tile.href}
            className="group relative flex h-28 items-center overflow-hidden bg-bc-bg focus-visible:outline-none md:h-75"
          >
            <TileVisual image={tile.image} />
            <div aria-hidden className="absolute inset-0 scrim" />
            {/* Tablet tiles are narrow, so copy reaches past the scrim's fade: add an even wash. */}
            <div aria-hidden className="absolute inset-0 hidden bg-bc-bg/25 md:block lg:hidden" />
            <div
              className={cn(
                "relative flex w-full items-center justify-between px-gutter md:block md:px-gutter-md lg:px-gutter-lg",
                // Left column lines up with the 1440 container on wide screens.
                i % 2 === 0 && "2xl:pl-[max(4rem,calc((100vw-90rem)/2+4rem))]",
              )}
            >
              <h2 className="max-w-[12ch] type-title md:max-w-[10ch]">{tile.title}</h2>
              <p className="mt-4 hidden max-w-[22ch] type-body lg:max-w-[28ch] text-bc-text-muted md:line-clamp-3">
                {tile.description}
              </p>
              <span className="md:mt-6 md:block">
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
      ))}
    </ul>
  );
}
