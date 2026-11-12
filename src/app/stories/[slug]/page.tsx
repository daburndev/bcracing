import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { evaluate } from "next-mdx-remote-client/rsc";
import { formatDate, getNeighbours, getStories, getStory } from "@/lib/stories";
import { pageMetadata } from "@/lib/seo";
import { ui } from "@/content/en/ui";
import { mdxComponents } from "@/components/mdx/components";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { DevBadge } from "@/components/ui/DevBadge";
import { PageHero } from "@/components/sections/PageHero";

/**
 * Every published story is prerendered; an unknown slug must block and 404 rather than
 * stream a fallback shell, so instant-navigation validation is switched off for this route.
 */
export const instant = false;

/** Placeholder param while no story is published: Cache Components needs at least one. It 404s. */
const NONE = "__none__";

export function generateStaticParams() {
  const stories = getStories();
  return stories.length > 0 ? stories.map((s) => ({ slug: s.meta.slug })) : [{ slug: NONE }];
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const story = getStory((await params).slug);
  if (!story) return {};
  const { meta } = story;
  return pageMetadata({
    title: meta.title,
    description: meta.excerpt,
    path: `/stories/${meta.slug}`,
    type: "article",
    image: meta.cover ? { url: meta.cover, width: 1600, height: 900, alt: meta.coverAlt ?? meta.title } : undefined,
  });
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  const { meta } = story;

  const { content, error } = await evaluate({
    source: story.source,
    components: mdxComponents,
    options: { disableImports: true, disableExports: true },
  });
  if (error) throw error;

  const { newer, older } = getNeighbours(meta.slug);
  const t = ui.pages.stories;
  const eyebrow = [formatDate(meta.date), meta.round, meta.circuit].filter(Boolean).join(" · ");
  const cover = meta.cover
    ? { src: meta.cover, width: 1600, height: 900, alt: meta.coverAlt ?? "" }
    : undefined;

  return (
    <>
      <PageHero eyebrow={eyebrow} title={meta.title} image={cover && { wide: cover, square: cover }} placeholder="story cover" />

      <Container className="py-16 md:py-24">
        <article className="max-w-[68ch]">
          {meta.draft && <DevBadge kind="draft" className="mb-10" />}
          <p className="type-lead text-bc-text">{meta.excerpt}</p>
          <div className="mt-10 font-body text-lg leading-[1.7] text-bc-text-muted">{content}</div>
        </article>
      </Container>

      <nav aria-label={t.all} className="border-t border-bc-line">
        <ul className="grid gap-px bg-bc-seam md:grid-cols-2">
          {[
            { story: older, label: t.older },
            { story: newer, label: t.newer },
          ].map(({ story: s, label }, i) =>
            s ? (
              <li key={label} className={i === 1 ? "md:text-right" : undefined}>
                <Link
                  href={`/stories/${s.slug}`}
                  className="block h-full bg-bc-bg px-gutter py-10 hover:bg-bc-surface md:px-gutter-md lg:px-gutter-lg"
                >
                  <span className="type-label text-bc-grey-400">{label}</span>
                  <span className="mt-3 block font-display text-lg leading-tight font-bold uppercase">{s.title}</span>
                </Link>
              </li>
            ) : (
              <li key={label} aria-hidden className="hidden bg-bc-bg md:block" />
            ),
          )}
        </ul>
      </nav>

      <Container className="py-16 md:py-20">
        <CircleCta href="/stories" label={t.all} />
      </Container>
    </>
  );
}
