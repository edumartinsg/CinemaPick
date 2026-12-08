"use client";

import { useId, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Poster } from "@/components/ui/poster";
import { SAMPLE_FILMS } from "@/data/sample-films";

const SLOT_COUNT = 10;
const PROFILE_SLOTS = 5;

/**
 * Lets a new user choose the 10 films that define their taste.
 * Ten deliberate choices replace dozens of ratings, which is how the recommender
 * gets a starting taste profile without a cold start questionnaire.
 */
export function TopTenPicker() {
  const searchId = useId();
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? SAMPLE_FILMS.filter((film) => film.title.toLowerCase().includes(normalized))
    : SAMPLE_FILMS;
  const complete = pickedIds.length === SLOT_COUNT;

  function toggle(id: string) {
    setPickedIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return current.length >= SLOT_COUNT ? current : [...current, id];
    });
  }

  return (
    <div className="flex flex-1 flex-col gap-5">
      <ol className="grid grid-cols-5 gap-2" aria-label="Your top 10">
        {Array.from({ length: SLOT_COUNT }, (_, index) => {
          const film = SAMPLE_FILMS.find((item) => item.id === pickedIds[index]);
          return (
            <li key={index} className="relative">
              {film ? (
                <Poster title={film.title} className="h-24" />
              ) : (
                <div
                  aria-label={`Empty slot ${index + 1}`}
                  className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-line text-xl text-mist"
                >
                  +
                </div>
              )}
              {index < PROFILE_SLOTS && film && (
                <span className="absolute top-1 left-1 rounded bg-brand px-1.5 py-0.5 text-[11px] font-bold text-night">
                  {index + 1}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="-mt-3 text-[11px] text-mist">Slots 1 to 5 appear on your profile.</p>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={searchId} className="text-[13px] font-semibold">
          Search films
        </label>
        <input
          id={searchId}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try Interstellar"
          className="min-h-12 rounded-xl border border-line bg-plum px-3.5 text-[15px]"
        />
      </div>

      <ul className="rounded-xl border border-line bg-plum px-3.5">
        {matches.length === 0 && <li className="py-3 text-sm text-mist">No films match that search.</li>}
        {matches.map((film) => {
          const picked = pickedIds.includes(film.id);
          const full = !picked && complete;
          return (
            <li key={film.id} className="flex items-center gap-3 border-b border-soft py-2.5 last:border-b-0">
              <Poster className="h-[52px] w-9 flex-none rounded-md" />
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-sm font-semibold">{film.title}</span>
                <span className="text-xs text-mist">
                  {film.year} · {film.director}
                </span>
              </span>
              <Button
                variant="secondary"
                className="px-3 text-[13px]"
                aria-pressed={picked}
                disabled={full}
                onClick={() => toggle(film.id)}
              >
                {picked ? "Remove" : "Add"}
              </Button>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex flex-col gap-2.5 pt-2">
        {complete ? (
          <ButtonLink href="/" className="py-4 text-base">
            Continue
          </ButtonLink>
        ) : (
          <Button className="py-4 text-base" disabled>
            Continue ({pickedIds.length} of {SLOT_COUNT})
          </Button>
        )}
        <span className="text-center text-xs text-mist">
          Import from a Letterboxd CSV is planned for a later phase.
        </span>
      </div>
    </div>
  );
}
