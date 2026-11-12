import type { ReactNode } from "react";
import { isDev } from "@/lib/env";
import { cn } from "@/lib/cn";

type Props = {
  kind: "observed" | "tbc" | "draft";
  /** What's missing, shown as "TBC: <label>". */
  label?: string;
  className?: string;
  children?: ReactNode;
};

/** Dashed outline + tiny label around unconfirmed content. Renders nothing in production. */
export function DevBadge({ kind, label, className, children }: Props) {
  if (!isDev) return null;
  const text = kind === "observed" ? "Observed" : kind === "draft" ? "Draft — dev only" : `TBC${label ? `: ${label}` : ""}`;
  return (
    <span
      className={cn("inline-block outline-1 outline-offset-2 outline-bc-grey-400 outline-dashed", className)}
    >
      {children}
      <span className={cn("type-micro break-words text-bc-grey-400", children != null && "ml-2")}>{text}</span>
    </span>
  );
}
