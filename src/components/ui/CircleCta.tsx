import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Size = "md" | "sm";

type ArrowProps = {
  /** md = 40px (standalone), sm = 32px (inside tiles). */
  size?: Size;
  /** Render the hover look permanently (styleguide, active states). */
  filled?: boolean;
};

/**
 * The circle outline arrow, visual only. Put it inside an element with `group`
 * so the whole tile or row is the hit area and drives the hover fill.
 */
export function CircleArrow({ size = "md", filled = false }: ArrowProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-bc-text transition-colors duration-200",
        "group-hover:bg-bc-text group-hover:text-bc-bg",
        size === "md" ? "size-10" : "size-8",
        filled ? "bg-bc-text text-bc-bg" : "text-bc-text",
      )}
    >
      <ArrowRight size={16} strokeWidth={1.5} />
    </span>
  );
}

type CtaProps = ArrowProps & { href: string; className?: string } & (
    | { label: string; ariaLabel?: never }
    | { label?: never; ariaLabel: string }
  );

/** Circle arrow link with an optional Syncopate label to its right. */
export function CircleCta({ href, label, ariaLabel, size, filled, className }: CtaProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn("group inline-flex items-center gap-4 text-bc-text", !label && "rounded-full", className)}
    >
      <CircleArrow size={size} filled={filled} />
      {label && <span className="type-label text-balance">{label}</span>}
    </Link>
  );
}
