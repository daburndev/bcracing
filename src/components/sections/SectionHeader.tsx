import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Section label + 48px hairline, then an optional title. */
export function SectionHeader({ label, title, children }: { label: string; title?: string; children?: ReactNode }) {
  return (
    <header className="mb-10 md:mb-14">
      <SectionLabel as={title ? "p" : "h2"} rule>
        {label}
      </SectionLabel>
      {title && <h2 className="mt-6 type-title">{title}</h2>}
      {children}
    </header>
  );
}
