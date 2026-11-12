import type { ReactNode } from "react";

type Props = {
  as?: "p" | "h2" | "h3" | "span";
  /** Adds the 48 × 1px hairline below the label (section header pattern). */
  rule?: boolean;
  className?: string;
  children: ReactNode;
};

/** Wide-tracked Syncopate label, e.g. "PARTNERS". */
export function SectionLabel({ as: Tag = "p", rule = false, className, children }: Props) {
  return (
    <div className={className}>
      <Tag className="type-label-wide text-bc-text">{children}</Tag>
      {rule && <span aria-hidden className="mt-4 block h-px w-12 bg-bc-line" />}
    </div>
  );
}
