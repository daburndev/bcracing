import type { MetadataRoute } from "next";
import { nav } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { getStories } from "@/lib/stories";
import { getTimeline } from "@/lib/timeline";

/** Public routes + published stories. /styleguide is dev-only and never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteUrl).toString();
  const stories = getStories().filter((s) => !s.meta.draft);
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    ...nav.map((n) => ({ url: url(n.href), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(getTimeline().some((e) => e.status === "confirmed")
      ? [{ url: url("/racing/timeline"), changeFrequency: "monthly" as const, priority: 0.7 }]
      : []),
    ...stories.map((s) => ({
      url: url(`/stories/${s.meta.slug}`),
      lastModified: s.meta.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
