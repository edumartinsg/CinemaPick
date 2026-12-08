"use client";

import { useId, useState } from "react";
import { Poster } from "@/components/ui/poster";
import { ToggleChip } from "@/components/ui/chip";
import { SAMPLE_FILMS } from "@/data/sample-films";

interface SimilarFilmsStepProps {
  selectedIds: readonly string[];
  onToggle: (filmId: string) => void;
}

/** Lets the user name films they want the picks to feel close to. Picks influence ranking only, never filtering. */
export function SimilarFilmsStep({ selectedIds, onToggle }: SimilarFilmsStepProps) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? SAMPLE_FILMS.filter((film) => film.title.toLowerCase().includes(normalized))
    : SAMPLE_FILMS.slice(0, 6);

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={inputId} className="sr-only">
        Search a film
      </label>
      <input
        id={inputId}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a film"
        className="min-h-12 rounded-xl border border-line bg-plum px-3.5 text-[15px]"
      />
      <ul className="flex flex-col gap-2">
        {matches.map((film) => (
          <li key={film.id} className="flex items-center gap-2.5 rounded-xl border border-line bg-plum p-2">
            <Poster className="h-[46px] w-8 flex-none rounded" />
            <span className="flex-1 text-sm font-semibold">
              {film.title} <span className="font-normal text-mist">{film.year}</span>
            </span>
            <ToggleChip selected={selectedIds.includes(film.id)} onToggle={() => onToggle(film.id)}>
              {selectedIds.includes(film.id) ? "Selected" : "Pick"}
            </ToggleChip>
          </li>
        ))}
      </ul>
    </div>
  );
}
