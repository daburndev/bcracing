import type { MetadataRoute } from "next";
import { siteMeta } from "@/content/site";
import { tokens } from "@/styles/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteMeta.name,
    short_name: siteMeta.name,
    description: siteMeta.description,
    start_url: "/",
    display: "browser",
    background_color: tokens.bg,
    theme_color: tokens.bg,
    icons: [
      { src: "/images/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/logo/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
