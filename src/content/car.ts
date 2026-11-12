import type { Fact } from "@/content/types";

/** Mirrors docs/context/team.md. */
export const car = {
  number: { status: "observed", value: "96", source: "windscreen 'N96', media/car.JPG" } as Fact<string>,
  name: { status: "observed", value: "Honda Jazz", source: "media/car.JPG" } as Fact<string>,
  spec: [
    { label: "Class", fact: { status: "confirmed", value: "Siam Group N", source: "Ronald, 2026-11-12 (results list)" } as Fact<string> },
    { label: "Model", fact: { status: "observed", value: "Honda Jazz (3rd generation)", source: "media/car.JPG" } as Fact<string> },
    { label: "Engine", fact: { status: "tbc", label: "engine" } as Fact<string> },
    { label: "Power", fact: { status: "tbc", label: "power" } as Fact<string> },
    { label: "Weight", fact: { status: "tbc", label: "weight" } as Fact<string> },
    { label: "Gearbox", fact: { status: "tbc", label: "gearbox" } as Fact<string> },
  ],
};
