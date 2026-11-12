import type { FactItem } from "./FactsRow";
import { isVisible } from "@/lib/facts";
import { FactText } from "@/components/ui/FactText";

/** Full-width label/value rows with hairlines. Renders nothing if no row is visible. */
export function SpecTable({ rows }: { rows: FactItem[] }) {
  const visible = rows.filter((r) => isVisible(r.fact));
  if (visible.length === 0) return null;
  return (
    <dl className="border-t border-bc-line">
      {visible.map(({ label, fact }) => (
        <div
          key={label}
          className="grid grid-cols-[minmax(7rem,1fr)_2fr] items-baseline gap-4 border-b border-bc-line py-4"
        >
          <dt className="type-label text-bc-grey-400">{label}</dt>
          <dd className="type-body text-bc-text">
            <FactText fact={fact} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
