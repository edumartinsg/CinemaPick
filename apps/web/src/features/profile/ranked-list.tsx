import type { RankedEntry } from "@/data/sample-profile";

/** A numbered list with a count per entry, used for top directors and similar rankings. */
export function RankedList({ entries, unit }: { entries: readonly RankedEntry[]; unit: string }) {
  return (
    <ol className="flex flex-col gap-3.5">
      {entries.map((entry, index) => (
        <li key={`${entry.name}-${index}`} className="flex items-center gap-3 text-sm">
          <span className="min-w-4 text-[13px] font-bold text-mist">{index + 1}</span>
          <span>{entry.name}</span>
          <span className="ml-auto text-xs text-mist">
            {entry.count} {unit}
          </span>
        </li>
      ))}
    </ol>
  );
}
