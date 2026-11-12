import fs from "node:fs";
import path from "node:path";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { isDev } from "@/lib/env";

const DIR = path.join(process.cwd(), "content/stories");

export type StoryMeta = {
  slug: string;
  title: string;
  /** ISO date, e.g. 2026-08-16. */
  date: string;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  round?: string;
  circuit?: string;
  draft: boolean;
};

export type Story = { meta: StoryMeta; source: string };

function fail(file: string, msg: string): never {
  throw new Error(`content/stories/${file}: ${msg}`);
}

function parse(file: string): Story {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { frontmatter: fm, strippedSource } = getFrontmatter<Record<string, unknown>>(raw);
  const str = (key: string, required = false) => {
    const v = fm[key];
    if (v === undefined || v === null || v === "") {
      if (required) fail(file, `missing "${key}" in frontmatter`);
      return undefined;
    }
    if (typeof v !== "string") fail(file, `"${key}" must be a string`);
    return v;
  };
  const date = str("date", true)!;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) fail(file, `"date" must be YYYY-MM-DD`);
  const cover = str("cover");
  if (cover && !str("coverAlt")) fail(file, `"coverAlt" is required when "cover" is set`);
  return {
    meta: {
      slug: file.replace(/\.mdx$/, ""),
      title: str("title", true)!,
      date,
      excerpt: str("excerpt", true)!,
      cover,
      coverAlt: str("coverAlt"),
      round: str("round"),
      circuit: str("circuit"),
      draft: fm.draft === true,
    },
    source: strippedSource,
  };
}

/**
 * All stories, newest first. Drafts only in dev. Reads synchronously so routes stay
 * fully prerendered under Cache Components.
 */
export function getStories(): Story[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(parse)
    .filter((s) => isDev || !s.meta.draft)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

export function getStory(slug: string): Story | undefined {
  return getStories().find((s) => s.meta.slug === slug);
}

/** Previous = older, next = newer. */
export function getNeighbours(slug: string) {
  const all = getStories();
  const i = all.findIndex((s) => s.meta.slug === slug);
  return { newer: i > 0 ? all[i - 1].meta : undefined, older: i >= 0 ? all[i + 1]?.meta : undefined };
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
