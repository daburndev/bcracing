import Image from "next/image";
import Link from "next/link";
import type { StoryMeta } from "@/lib/stories";
import { formatDate } from "@/lib/stories";
import { DevBadge } from "@/components/ui/DevBadge";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

/** 16:9 cover, date · circuit, title, two-line excerpt. Whole card is the link. */
export function StoryCard({ story }: { story: StoryMeta }) {
  return (
    <Link href={`/stories/${story.slug}`} className="group relative flex h-full flex-col bg-bc-bg focus-visible:outline-none">
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-600 ease-out-soft motion-safe:group-hover:scale-[1.03]">
          {story.cover ? (
            <Image
              src={story.cover}
              alt={story.coverAlt ?? ""}
              fill
              sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <PhotoPlaceholder description="story cover" className="size-full" />
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="type-label text-bc-grey-400">
          <time dateTime={story.date}>{formatDate(story.date)}</time>
          {story.circuit && <> · {story.circuit}</>}
        </p>
        <h2 className="mt-4 font-display text-xl leading-tight font-bold tracking-[0.02em] uppercase">{story.title}</h2>
        <p className="mt-3 line-clamp-2 type-body text-bc-text-muted">{story.excerpt}</p>
        {story.draft && <DevBadge kind="draft" className="mt-4 self-start" />}
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 outline-offset-[-4px] outline-bc-yellow group-focus-visible:outline-2 group-focus-visible:outline-solid"
      />
    </Link>
  );
}
