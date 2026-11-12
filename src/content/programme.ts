import type { Fact, ImageAsset } from "@/content/types";

export type ProgrammeCategory = {
  id: string;
  category: string;
  country: string;
  description: string;
  competitions: string[];
  logo?: ImageAsset;
  image?: ImageAsset;
};

type RacingProgramme = {
  introduction: string;
  categories: ProgrammeCategory[];
};

/**
 * Confirmed team plans, rather than a dated race calendar or completed entries.
 * Mirrors docs/context/team.md → Upcoming racing programme.
 */
export const racingProgramme: Fact<RacingProgramme> = {
  status: "confirmed",
  source: "Ronald, 2026-11-12 (upcoming programme)",
  value: {
    introduction:
      "Our upcoming programme brings together circuit racing and drift competition in Thailand, alongside every YMC event in Myanmar.",
    categories: [
      {
        id: "circuit-racing",
        category: "Circuit racing",
        country: "Thailand",
        description: "Our circuit racing programme for the 2027 season.",
        competitions: ["PT Maxnitron Racing Series 2027"],
        logo: {
          src: "/images/racing/ptrs.png",
          width: 806,
          height: 216,
          alt: "PT Maxnitron Racing Series",
        },
        image: {
          src: "/images/racing/car-tile.webp",
          width: 1356,
          height: 763,
          alt: "B.C Racing's circuit racing car on track",
          position: "center",
        },
      },
      {
        id: "drift",
        category: "Drift",
        country: "Thailand",
        description: "Two competitions within our drift programme in Thailand.",
        competitions: ["D1 Grand Prix", "DC Drift Competition"],
      },
      {
        id: "ymc-events",
        category: "YMC events",
        country: "Myanmar",
        description: "Competing at home across all Yangon Motorsport Complex events.",
        competitions: ["All YMC events"],
        logo: {
          src: "/images/partners/ymc-plate.png",
          width: 1097,
          height: 438,
          alt: "Yangon Motorsport Complex (YMC)",
        },
      },
    ],
  },
};
