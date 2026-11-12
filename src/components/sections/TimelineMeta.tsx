import type { TimelineEntry } from "@/content/timeline";
import { ui } from "@/content/en/ui";
import { DevBadge } from "@/components/ui/DevBadge";

const t = ui.pages.timeline;

/** "DRIVER · MILESTONE" label, plus a dev badge for unconfirmed entries. */
export function TimelineKicker({ entry }: { entry: TimelineEntry }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 type-micro text-bc-grey-400">
      <span>
        {t.subject[entry.subject]} · {t.type[entry.type]}
      </span>
      {entry.status === "observed" && <DevBadge kind="observed" />}
      {entry.status === "tbc" && <DevBadge kind="tbc" label={entry.tbc} />}
    </p>
  );
}

/** "P3 · Class P1 · PTRS · Chang" — only the parts that exist. */
export function TimelineResult({ entry }: { entry: TimelineEntry }) {
  const parts = [
    entry.result?.position,
    entry.result?.classPosition && `${t.classPosition} ${entry.result.classPosition}`,
    entry.series,
    entry.carClass,
    entry.circuit,
    entry.country,
  ].filter(Boolean);
  if (parts.length === 0) return null;
  return <p className="type-label text-bc-text">{parts.join(" · ")}</p>;
}
