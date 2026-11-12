import type { Fact, ImageAsset } from "@/content/types";
import { ui } from "@/content/en/ui";
import { team } from "@/content/team";
import { drivers, driversDebut } from "@/content/drivers";

export type HeroSlide = {
  id: string;
  /** Wide crop for ≥ md, square crop for mobile. */
  image: { wide: ImageAsset; square: ImageAsset };
  /** Optional muted background loop; fades in over the still once the page has loaded. */
  video?: { mp4: string; webm: string };
  /** Optional bold display line above the tagline (v1 shows none: the logo carries the name). */
  headline?: string;
  /** Word of the headline set in the Myanmar flag bands (approved exception). */
  headlineFlagWord?: string;
  /** Prefix read by search engines and screen readers only, so the h1 still names the team. */
  srPrefix?: string;
  /** Team tagline once confirmed; `taglineFallback` (confirmed positioning) renders until then. */
  tagline: Fact<string>;
  taglineFallback: string;
  /** Show the tagline on screen. When false it stays in the h1 for search engines and screen readers only. */
  showTagline?: boolean;
  cta: { label: string; href: string };
};

export const heroSlides: HeroSlide[] = [
  {
    id: "team",
    image: {
      wide: { src: "/images/home/hero-wide.webp", width: 1720, height: 737, alt: "Race car on track" },
      square: { src: "/images/home/hero-square.webp", width: 1016, height: 1016, alt: "Race car on track" },
    },
    video: { mp4: "/images/home/hero.mp4", webm: "/images/home/hero.webm" },
    headline: "Myanmar on the grid", // Ronald, 2026-11-12
    headlineFlagWord: "Myanmar",
    srPrefix: "B.C Racing — ",
    tagline: { status: "tbc", label: 'tagline — "Racing is our DNA"?' },
    taglineFallback: "Myanmar's first international racing team",
    showTagline: false, // Ronald, 2026-11-12: footage + CTA only
    cta: { label: "Discover our racing programme", href: "/racing" },
  },
];

export type TileImage =
  | { kind: "photo"; src: string; width: number; height: number; position?: string }
  | { kind: "cutout"; src: string; width: number; height: number }
  | { kind: "placeholder"; description: string };

export type FeatureTile = {
  title: string;
  /** One line under the title (md+ only). Optional. */
  description?: string;
  href: string;
  image: TileImage;
  /** Small label above the title (a confirmed fact). */
  kicker?: Fact<string>;
  /** Part of the kicker shown in the logo gradient (approved exception for "since 2016"). */
  kickerHighlight?: string;
  /** Line under the title, e.g. the driver's name. */
  subtitle?: Fact<string>;
  /** Full-width lead tile with room for the portrait. */
  featured?: boolean;
  /** Small logos above the title, so the tile explains itself at a glance. */
  logos?: (ImageAsset & { treatment: "plate" | "screen" })[];
};

/** Order = display order. Our Drivers leads (Ronald, 2026-11-12). */
export const featureTiles: FeatureTile[] = [
  {
    title: ui.nav.drivers,
    description: "The drivers who represent B.C Racing on track.",
    href: "/drivers",
    image: { kind: "cutout", src: "/images/drivers/driver-cutout.webp", width: 782, height: 1094 },
    kicker: driversDebut,
    kickerHighlight: "since 2016",
    subtitle: drivers[0]?.name,
    featured: true,
  },
  {
    title: ui.nav.team,
    // No description: the FIA line above the title already says it (Ronald, 2026-11-12).
    href: "/team",
    image: { kind: "photo", src: "/images/team/team-wide.webp", width: 2048, height: 1024, position: "75% 0%" },
    kicker: team.distinction,
  },
  {
    title: ui.nav.racing,
    description: "Our season in Thailand's circuit racing series.",
    href: "/racing",
    image: { kind: "photo", src: "/images/racing/car-tile.webp", width: 1356, height: 763 },
    // Third-party marks: OK to display confirmed by Ronald (2026-11-12).
    logos: [
      { src: "/images/racing/ptrs.png", width: 806, height: 216, alt: "PT Maxnitron Racing Series (PTRS)", treatment: "screen" },
      { src: "/images/racing/fia-plate.png", width: 2321, height: 1682, alt: "FIA", treatment: "plate" },
    ],
  },
  {
    title: ui.nav.stories,
    description: "Race reports and news from the team.",
    href: "/stories",
    // Phase 6: the newest published story's cover takes over when one exists.
    image: { kind: "photo", src: "/images/home/stories-tile.webp", width: 1170, height: 878, position: "60% 15%" },
  },
];
