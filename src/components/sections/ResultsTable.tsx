import type { RaceResult } from "@/content/season";
import { ui } from "@/content/en/ui";

const L = ui.pages.racing.results;

/** Results by round. Table from md; stacked rows on mobile (round + circuit, then positions). */
export function ResultsTable({ results }: { results: RaceResult[] }) {
  if (results.length === 0) return null;
  return (
    <>
      <table className="hidden w-full border-t border-bc-line text-left md:table">
        <thead>
          <tr className="border-b border-bc-line">
            {[L.round, L.circuit, L.date, L.race, L.position, L.classPosition].map((h) => (
              <th key={h} scope="col" className="py-4 pr-6 type-label font-normal text-bc-grey-400">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={`${r.round}-${r.race}`} className="border-b border-bc-line type-body text-bc-text">
              <td className="py-4 pr-6">{r.round}</td>
              <td className="py-4 pr-6">{r.circuit ?? "—"}</td>
              <td className="py-4 pr-6 text-bc-text-muted">{r.date ?? "—"}</td>
              <td className="py-4 pr-6">{r.race}</td>
              <td className="py-4 pr-6">{r.position}</td>
              <td className="py-4">{r.classPosition ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="border-t border-bc-line md:hidden">
        {results.map((r) => (
          <li key={`${r.round}-${r.race}`} className="border-b border-bc-line py-5">
            <p className="type-label text-bc-grey-400">
              {[r.round, r.date].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-2 type-body text-bc-text">
              {[r.circuit, r.race].filter(Boolean).join(" — ")}
            </p>
            <p className="mt-2 flex gap-6 type-body text-bc-text-muted">
              <span>
                {L.position} <span className="text-bc-text">{r.position}</span>
              </span>
              <span>
                {L.classPosition} <span className="text-bc-text">{r.classPosition ?? "—"}</span>
              </span>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
