import type { Fact } from "@/content/types";
import { ui } from "@/content/en/ui";

export type NavItem = { label: string; href: string };

/** Display order for header, mobile menu and footer. Our Drivers leads (Ronald, 2026-11-12). */
export const nav: NavItem[] = [
  { label: ui.nav.drivers, href: "/drivers" },
  { label: ui.nav.team, href: "/team" },
  { label: ui.nav.racing, href: "/racing" },
  { label: ui.nav.stories, href: "/stories" },
  { label: ui.nav.partners, href: "/partners" },
];

export type SocialPlatform = "facebook" | "instagram" | "tiktok" | "youtube";

export type Social = { platform: SocialPlatform; name: string; url: Fact<string> };

/** Official handle on every platform (Ronald, 2026-11-12). */
export const socialHandle = "bcracingofficial";
const confirmed = (value: string) => ({ status: "confirmed" as const, value, source: "Ronald, 2026-11-12" });

/** Official accounts. Mirrors docs/context/team.md. Only confirmed ones render. */
export const socials: Social[] = [
  { platform: "facebook", name: "Facebook", url: confirmed(`https://www.facebook.com/${socialHandle}`) },
  { platform: "instagram", name: "Instagram", url: confirmed(`https://www.instagram.com/${socialHandle}`) },
  { platform: "tiktok", name: "TikTok", url: confirmed(`https://www.tiktok.com/@${socialHandle}`) },
  { platform: "youtube", name: "YouTube", url: confirmed(`https://www.youtube.com/@${socialHandle}`) },
];

export const siteMeta = {
  name: "B.C Racing",
  /** Default document title (homepage). */
  title: "B.C Racing — Myanmar's first international professional racing team",
  /** Confirmed positioning (team.md). */
  description: "Myanmar's first international professional racing team.",
};
