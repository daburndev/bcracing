import { isDev } from "@/lib/env";
import { cn } from "@/lib/cn";

type Props = {
  /** What photo belongs here — shown as a label in dev only. */
  description: string;
  /** Size it from the parent, e.g. "absolute inset-0" or "aspect-video". */
  className?: string;
};

/**
 * Stands in wherever a real photo is missing: surface fill with a faint oversized
 * BC outline anchored right. Never replace with stock, AI or mockup imagery.
 */
export function PhotoPlaceholder({ description, className }: Props) {
  return (
    <div aria-hidden className={cn("@container relative overflow-hidden bg-bc-surface", className)}>
      <span className="pointer-events-none absolute top-1/2 -right-[4cqw] -translate-y-1/2 font-display text-[40cqw] leading-none font-bold text-transparent select-none [-webkit-text-stroke:1px_color-mix(in_srgb,var(--bc-text)_4%,transparent)]">
        BC
      </span>
      {isDev && (
        <span className="absolute top-3 left-3 type-micro text-bc-grey-400">[Photo TBC: {description}]</span>
      )}
    </div>
  );
}
