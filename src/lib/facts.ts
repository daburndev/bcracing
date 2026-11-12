import type { ConfirmedFact, Fact } from "@/content/types";
import { isDev } from "@/lib/env";

/** Safe to publish: confirmed by the team. Use this to decide whether a container renders in production. */
export function isPublishable<T>(fact: Fact<T>): fact is ConfirmedFact<T> {
  return fact.status === "confirmed";
}

/** Should this fact take up space in the current build? Production: confirmed only. Dev: everything. */
export function isVisible<T>(fact: Fact<T>): boolean {
  return isPublishable(fact) || isDev;
}

/** The value to render, or undefined. Confirmed everywhere; observed in dev only; tbc never has a value. */
export function show<T>(fact: Fact<T>): T | undefined {
  if (fact.status === "confirmed") return fact.value;
  if (fact.status === "observed" && isDev) return fact.value;
  return undefined;
}
