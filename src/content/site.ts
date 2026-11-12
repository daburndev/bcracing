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

export type SocialPlatform = "youtube" | "instagram" | "facebook";

export type Social = { platform: SocialPlatform; name: string; url: Fact<string> };

/** Official accounts. Mirrors docs/context/team.md → TBC "Official social links". Only confirmed ones render. */
export const socials: Social[] = [
  { platform: "youtube", name: "YouTube", url: { status: "tbc", label: "YouTube URL" } },
  { platform: "instagram", name: "Instagram", url: { status: "tbc", label: "Instagram URL" } },
  { platform: "facebook", name: "Facebook", url: { status: "tbc", label: "Facebook URL" } },
];

export const siteMeta = {
  name: "B.C Racing",
  /** Default document title (homepage). */
  title: "B.C Racing — Myanmar's first international professional racing team",
  /** Confirmed positioning (team.md). */
  description: "Myanmar's first international professional racing team.",
};
