/**
 * Every fact from the team carries a status (mirrors docs/context/team.md).
 * Production renders `confirmed` only; dev renders all three with a badge.
 */
export type ConfirmedFact<T> = { status: "confirmed"; value: T; source?: string };
export type ObservedFact<T> = { status: "observed"; value: T; source: string };
export type TbcFact = { status: "tbc"; label: string };

export type Fact<T> = ConfirmedFact<T> | ObservedFact<T> | TbcFact;

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position when the image is cropped by its frame. */
  position?: string;
};
