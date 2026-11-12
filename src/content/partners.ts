import type { Fact, ImageAsset } from "@/content/types";

export type Partner = {
  id: string;
  name: Fact<string>;
  tier: "title" | "official" | "supplier";
  logo: ImageAsset;
  /** Written OK to display the logo. Until confirmed, production shows the name as text. */
  logoApproval: Fact<true>;
  /** One line on who they are, for the Partners page. */
  about: Fact<string>;
};

/** Mirrors docs/context/team.md. Title partner first. */
export const partners: Partner[] = [
  {
    id: "ymc",
    name: { status: "confirmed", value: "Yangon Motorsport Complex", source: "media/titlesponsor.jpg" },
    tier: "title",
    logo: {
      src: "/images/partners/ymc-plate.png",
      width: 1097,
      height: 438,
      alt: "Yangon Motorsport Complex (YMC)",
    },
    logoApproval: { status: "confirmed", value: true, source: "Ronald, 2026-11-12" },
    about: { status: "tbc", label: "one line about YMC" },
  },
];
