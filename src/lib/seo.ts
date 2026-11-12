import type { Metadata } from "next";
import { siteMeta } from "@/content/site";

export const OG_IMAGE = { url: "/images/og/og-base.jpg", width: 1200, height: 630, alt: "B.C Racing" };

type PageMeta = {
  /** Page title; omit on the homepage to use the default site title. */
  title?: string;
  description: string;
  /** Path from the site root, e.g. "/team". */
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  type?: "website" | "article";
};

/**
 * Full metadata for a page: canonical URL plus Open Graph and Twitter cards. Next merges
 * metadata shallowly, so each page sets these whole rather than inheriting fragments.
 */
export function pageMetadata({ title, description, path, image = OG_IMAGE, type = "website" }: PageMeta): Metadata {
  const fullTitle = title ? `${title} — ${siteMeta.name}` : siteMeta.title;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: siteMeta.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
