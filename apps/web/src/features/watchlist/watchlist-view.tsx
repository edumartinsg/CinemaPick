"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { NO_LIST_FILTERS, filterFilms, optionsOf, toggleWithLimit, type ListFilters } from "@cinemapick/core";
import type { FilmSummary } from "@cinemapick/shared";
import { Button } from "@/components/ui/button";
import { ToggleChip } from "@/components/ui/chip";
import { Poster } from "@/components/ui/poster";
import { LuckyDrop } from "./lucky-drop";

const LENGTHS = [
  { label: "Under 90 min", minutes: 90 },
  { label: "Under 2h", minutes: 120 },
] as const;

const FILTER_LIMIT = 4;

type ListField = "genres" | "countries" | "decades";

/**
 * The watchlist with filters that apply to both the list and the Lucky Drop pick.
 * Options come from the films in the list, so no filter can ever produce an empty screen by itself.
 */
export function WatchlistView({ films }: { films: readonly FilmSummary[] }) {
  const [filters, setFilters] = useState<ListFilters>(NO_LIST_FILTERS);
  const options = useMemo(() => optionsOf(films), [films]);
  const visible = useMemo(() => filterFilms(films, filters), [films, filters]);

  const active =
    filters.genres.length + filters.countries.length + filters.decades.length + (filters.underMinutes ? 1 : 0);

  function toggle(field: ListField, value: string) {
    setFilters((current) => ({
      ...current,
      [field]: toggleWithLimit(current[field], value, FILTER_LIMIT),
    }));
  }

  function toggleLength(minutes: number) {
    setFilters((current) => ({
      ...current,
      underMinutes: current.underMinutes === minutes ? undefined : minutes,
    }));
  }

  return (
    <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <div className="flex flex-col gap-4 lg:sticky lg:top-6">
        <section aria-label="Filters" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-bold">
              Filters {active > 0 && <span className="font-medium text-mist">{active} on</span>}
            </h2>
            {active > 0 && (
              <Button variant="secondary" className="min-h-9 px-3 text-xs" onClick={() => setFilters(NO_LIST_FILTERS)}>
                Clear
              </Button>
            )}
          </div>
          <ChipGroup
            label="Genre"
            options={options.genres}
            selected={filters.genres}
            onToggle={(v) => toggle("genres", v)}
          />
          <ChipGroup
            label="Country"
            options={options.countries}
            selected={filters.countries}
            onToggle={(v) => toggle("countries", v)}
          />
          <ChipGroup
            label="Decade"
            options={options.decades}
            selected={filters.decades}
            onToggle={(v) => toggle("decades", v)}
          />
          <div role="group" aria-label="Filter by length" className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-mist">LENGTH</span>
            <div className="flex flex-wrap gap-1.5">
              {LENGTHS.map((length) => (
                <ToggleChip
                  key={length.minutes}
                  selected={filters.underMinutes === length.minutes}
                  onToggle={() => toggleLength(length.minutes)}
                >
                  {length.label}
                </ToggleChip>
              ))}
            </div>
          </div>
        </section>

        <LuckyDrop films={visible} />
      </div>

      <section aria-label="Your films">
        <p className="pb-1 text-xs text-mist" role="status">
          Showing {visible.length} of {films.length}
        </p>
        {visible.length === 0 ? (
          <p className="py-4 text-sm text-mist">No films in your watchlist match those filters.</p>
        ) : (
          <ul>
            {visible.map((film) => (
              <li key={film.id} className="border-b border-soft last:border-b-0">
                <Link
                  href={`/films/${film.id}`}
                  className="flex items-center gap-3 py-3 transition-colors hover:bg-plum/60"
                >
                  <Poster className="h-16 w-11 flex-none rounded-md" />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-semibold">{film.title}</span>
                    <span className="text-xs text-mist">
                      {film.year} · {film.country} · {film.runtimeMinutes} min
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ChipGroup({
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
    <div role="group" aria-label={`Filter by ${label.toLowerCase()}`} className="flex flex-col gap-1.5">
      <span className="text-[11px] font-bold text-mist">{label.toUpperCase()}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <ToggleChip key={option} selected={selected.includes(option)} onToggle={() => onToggle(option)}>
            {option}
          </ToggleChip>
        ))}
      </div>
    </div>
  );
}
