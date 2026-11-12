import type { Fact } from "@/content/types";

/** Mirrors docs/context/team.md. */
export const team = {
  name: { status: "confirmed", value: "B.C Racing", source: "Logo file" } as Fact<string>,
  positioning: {
    status: "confirmed",
    value: "Myanmar's first international professional racing team",
    source: "Ronald",
  } as Fact<string>,
  competesIn: { status: "confirmed", value: "Thailand's circuit racing series", source: "Ronald" } as Fact<string>,
  distinction: {
    status: "confirmed",
    value: "Only Myanmar professional international racing team with FIA certified drivers",
    source: "Ronald, 2026-11-12",
  } as Fact<string>,
  statement: { status: "tbc", label: "team story / mission in the team's own words" } as Fact<string>,
  facts: [
    { label: "Founded", fact: { status: "tbc", label: "founding year" } as Fact<string> },
    { label: "Base", fact: { status: "tbc", label: "base city" } as Fact<string> },
    {
      label: "Series",
      fact: { status: "confirmed", value: "PTRS", source: "Ronald, 2026-11-12" } as Fact<string>,
    },
    {
      label: "Car number",
      fact: { status: "observed", value: "96", source: "windscreen 'N96', media/car.JPG" } as Fact<string>,
    },
  ],
  people: {
    status: "confirmed",
    value: [{ name: "Zaw Myo Paing", role: "Founder & driver" }],
    source: "Ronald, 2026-11-12",
  } as Fact<{ name: string; role: string }[]>,
};

export const teamHero = {
  wide: {
    src: "/images/team/team-wide.webp",
    width: 2048,
    height: 1024,
    alt: "Team members and driver in front of the garage at Chang International Circuit",
    position: "50% 30%",
  },
  square: {
    src: "/images/team/team-4x3.webp",
    width: 1541,
    height: 1156,
    alt: "Team members and driver in front of the garage at Chang International Circuit",
  },
};
