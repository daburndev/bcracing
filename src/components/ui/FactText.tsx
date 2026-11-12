import type { ReactNode } from "react";
import type { Fact } from "@/content/types";
import { isDev } from "@/lib/env";
import { DevBadge } from "@/components/ui/DevBadge";

type Props<T> = {
  fact: Fact<T>;
  render?: (value: T) => ReactNode;
};

/**
 * Renders a fact by status. Production: confirmed only, everything else is null.
 * Dev: observed values and tbc labels inside a DevBadge.
 */
export function FactText<T>({ fact, render = (value) => String(value) }: Props<T>) {
  if (fact.status === "confirmed") return <>{render(fact.value)}</>;
  if (!isDev) return null;
  if (fact.status === "observed") return <DevBadge kind="observed">{render(fact.value)}</DevBadge>;
  return <DevBadge kind="tbc" label={fact.label} />;
}
