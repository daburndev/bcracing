import Image from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";

type FigureProps = { src: string; width: number; height: number; alt: string; caption?: string };

/** Story image: full column width, caption below. Use this rather than markdown images. */
export function Figure({ src, width, height, alt, caption }: FigureProps) {
  return (
    <figure className="my-12">
      <Image src={src} width={width} height={height} alt={alt} sizes="(min-width: 48rem) 720px, 100vw" className="h-auto w-full" />
      {caption && <figcaption className="mt-3 text-sm text-bc-grey-400">{caption}</figcaption>}
    </figure>
  );
}

function A({ href = "", children, ...rest }: ComponentProps<"a">) {
  const cls = "text-bc-text underline decoration-1 underline-offset-4 hover:decoration-bc-grey-400";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

/** Dark prose: Montserrat 18/1.7 muted body, Syncopate headings, white underlined links. */
export const mdxComponents: MDXComponents = {
  h2: (p) => <h2 className="mt-16 mb-6 type-title text-bc-text" {...p} />,
  h3: (p) => <h3 className="mt-12 mb-4 type-label text-bc-text" {...p} />,
  p: (p) => <p className="my-6" {...p} />,
  a: A,
  ul: (p) => <ul className="my-6 list-disc space-y-2 pl-6 marker:text-bc-grey-500" {...p} />,
  ol: (p) => <ol className="my-6 list-decimal space-y-2 pl-6 marker:text-bc-grey-500" {...p} />,
  blockquote: (p) => <blockquote className="my-10 border-l border-bc-line pl-6 text-bc-text [&>p]:my-0" {...p} />,
  strong: (p) => <strong className="font-medium text-bc-text" {...p} />,
  code: (p) => <code className="font-mono text-[0.9em] text-bc-text" {...p} />,
  hr: () => <hr className="my-12 border-bc-line" />,
  img: ({ src, alt }) => (
    // Markdown images have no dimensions; prefer <Figure>. Rendered at 16:9.
    <span className="relative my-12 block aspect-video">
      <Image src={String(src)} alt={alt ?? ""} fill sizes="(min-width: 48rem) 720px, 100vw" className="object-cover" />
    </span>
  ),
  Figure,
};
