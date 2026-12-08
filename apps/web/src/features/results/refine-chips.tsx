"use client";

import { useRouter } from "next/navigation";
import { toQueryEntries, toggleWithLimit, type WizardSelection } from "@cinemapick/core";
import { ToggleChip } from "@/components/ui/chip";
import { DECADES, GENRES, WIZARD_LIMIT } from "@/data/sample-options";

/**
 * Lets someone narrow a result list by genre and decade without going back through the wizard.
 * It rewrites the URL, so the refined list stays shareable and survives a refresh.
 * The country is never changed here, it is the one filter that decides which films may appear at all.
 */
export function RefineChips({ selection }: { selection: WizardSelection }) {
  const router = useRouter();

  function change(field: "genres" | "decades", value: string) {
    const next: WizardSelection = {
      ...selection,
      [field]: toggleWithLimit(selection[field], value, WIZARD_LIMIT),
    };
    const query = new URLSearchParams(toQueryEntries(next)).toString();
    router.replace(query ? `/results?${query}` : "/results", { scroll: false });
  }

  return (
    <div className="flex flex-col gap-2.5">
      <ChipRow
        label="Genre"
        options={GENRES}
        selected={selection.genres}
        onToggle={(value) => change("genres", value)}
      />
      <ChipRow
        label="Decade"
        options={DECADES}
        selected={selection.decades}
        onToggle={(value) => change("decades", value)}
      />
    </div>
  );
}

function ChipRow({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: readonly string[];
  selected: readonly string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={`Refine by ${label.toLowerCase()}`} className="flex flex-col gap-1.5">
      <span className="text-[11px] font-bold text-mist">{label.toUpperCase()}</span>
      <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
        {options.map((option) => (
          <ToggleChip
            key={option}
            selected={selected.includes(option)}
            onToggle={() => onToggle(option)}
            className="flex-none"
          >
            {option}
          </ToggleChip>
        ))}
      </div>
    </div>
  );
}
