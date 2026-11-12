import type { Fact, ImageAsset } from "@/content/types";
import type { SocialPlatform } from "@/content/site";

export type Driver = {
  id: string;
  name: Fact<string>;
  nationality: Fact<{ country: string; flag: string }>;
  number: Fact<string>;
  bio: Fact<string>;
  highlights: Fact<string[]>;
  socials: { platform: SocialPlatform; name: string; url: Fact<string> }[];
  portrait: ImageAsset;
};

/** Drivers as a group (team.md → Confirmed). */
export const driversDebut: Fact<string> = {
  status: "confirmed",
  value: "International debut since 2016",
  source: "Ronald, 2026-11-12",
};

/** Mirrors docs/context/team.md. A driver only renders once their name is confirmed. */
export const drivers: Driver[] = [
  {
    id: "zm-paing",
    name: { status: "observed", value: "Z.M. Paing", source: "race-suit belt, media/driver.PNG" },
    nationality: {
      status: "observed",
      value: { country: "Myanmar", flag: "/flags/mm.svg" },
      source: "flag on race-suit belt, media/driver.PNG",
    },
    number: { status: "observed", value: "96", source: "windscreen 'N96', media/car.JPG" },
    bio: { status: "tbc", label: "short bio" },
    highlights: { status: "tbc", label: "racing history" },
    socials: [],
    portrait: {
      src: "/images/drivers/driver-cutout.webp",
      width: 782,
      height: 1094,
      alt: "Driver in a black race suit, hands on hips",
    },
  },
];
