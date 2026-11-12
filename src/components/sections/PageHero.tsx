import { getImageProps } from "next/image";
import type { ImageAsset } from "@/content/types";
import { Container } from "@/components/ui/Container";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

type Props = {
  eyebrow: string;
  title: string;
  /** Wide crop for ≥ md, square for mobile. Omit for a placeholder. */
  image?: { wide: ImageAsset; square: ImageAsset };
  placeholder?: string;
};

/** Inner-page hero band: 50vh desktop / 40vh mobile (min 320px), left scrim, eyebrow + h1. */
export function PageHero({ eyebrow, title, image, placeholder = "page hero photo" }: Props) {
  let visual;
  if (image) {
    const common = { alt: image.wide.alt, sizes: "100vw" };
    const {
      props: { srcSet: wideSet },
    } = getImageProps({ ...common, src: image.wide.src, width: image.wide.width, height: image.wide.height });
    const {
      props: { srcSet: squareSet, ...img },
    } = getImageProps({
      ...common,
      src: image.square.src,
      width: image.square.width,
      height: image.square.height,
      loading: "eager",
      fetchPriority: "high",
    });
    visual = (
      <picture>
        <source media="(min-width: 48rem)" srcSet={wideSet} />
        <source srcSet={squareSet} />
        <img
          {...img}
          alt={img.alt}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: image.wide.position ?? "70% 50%" }}
        />
      </picture>
    );
  } else {
    visual = <PhotoPlaceholder description={placeholder} className="absolute inset-0" />;
  }

  return (
    <section className="relative flex h-[40vh] min-h-80 items-end overflow-hidden bg-bc-bg md:h-[50vh]">
      {visual}
      <div aria-hidden className="absolute inset-0 scrim" />
      <Container className="relative pb-10 md:pb-16">
        <p className="type-label text-bc-text-muted">{eyebrow}</p>
        <h1 className="mt-4 type-display">{title}</h1>
      </Container>
    </section>
  );
}
