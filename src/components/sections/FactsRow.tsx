import type { Fact } from "@/content/types";
import { isVisible } from "@/lib/facts";
import { FactText } from "@/components/ui/FactText";

export type FactItem = { label: string; fact: Fact<string> };

/** 2–4 stat blocks with hairline dividers. Renders nothing if no fact is visible. */
export function FactsRow({ items }: { items: FactItem[] }) {
  const visible = items.filter((i) => isVisible(i.fact));
  if (visible.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 border-y border-bc-line md:grid-flow-col md:auto-cols-fr md:grid-cols-none">
      {visible.map(({ label, fact }, i) => (
        <div
          key={label}
          className={[
            "flex flex-col-reverse gap-3 px-5 py-8 md:px-8",
            i % 2 === 1 ? "border-l border-bc-line" : "",
            i >= 2 ? "border-t border-bc-line md:border-t-0" : "",
            i >= 1 ? "md:border-l" : "",
          ].join(" ")}
        >
          <dt className="type-label text-bc-grey-400">{label}</dt>
          <dd className="type-stat">
            <FactText fact={fact} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
