"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { FilmSummary } from "@cinemapick/shared";
import { Poster } from "@/components/ui/poster";

const VISIBLE = 5;

/**
 * The user's top films. Five show by default and a plus tile opens positions six to ten, so the
 * profile stays calm while the full list is one tap away. Rank badges keep the order readable.
 */
export function TopFilms({ films }: { films: readonly FilmSummary[] }) {
  const moreId = useId();
  const [expanded, setExpanded] = useState(false);
  const first = films.slice(0, VISIBLE);
  const rest = films.slice(VISIBLE);

  return (
    <section aria-labelledby="top-title" className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between">
        <h2 id="top-title" className="text-[17px] font-bold">
          Top films
        </h2>
        <Link href="/onboarding" className="text-[13px] underline">
          Edit top 10
        </Link>
      </div>

      <ol className="grid grid-cols-5 gap-2 lg:gap-3">
        {first.map((film, index) => (
          <Slot key={film.id} film={film} rank={index + 1} />
        ))}
      </ol>

      {rest.length > 0 && (
        <>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={moreId}
            onClick={() => setExpanded((value) => !value)}
            className="flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line text-[13px] font-semibold text-mist transition-colors hover:border-brand hover:text-cream"
          >
            <span aria-hidden="true" className="text-lg leading-none text-brand">
              {expanded ? "−" : "+"}
            </span>
            {expanded ? "Show top 5 only" : `See positions 6 to ${films.length}`}
          </button>
          <ol id={moreId} start={VISIBLE + 1} hidden={!expanded} className="grid grid-cols-5 gap-2 lg:gap-3">
            {rest.map((film, index) => (
              <Slot key={film.id} film={film} rank={VISIBLE + index + 1} />
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

function Slot({ film, rank }: { film: FilmSummary; rank: number }) {
  return (
    <li className="relative">
      <Link
        href={`/films/${film.id}`}
        aria-label={`${rank}. ${film.title}`}
        className="block transition-opacity hover:opacity-85"
      >
        <Poster title={film.title} className="h-24 sm:h-32 lg:h-40" />
      </Link>
      <span className="absolute top-1 left-1 rounded bg-brand px-1.5 py-0.5 text-[11px] font-bold text-night">
        {rank}
      </span>
    </li>
  );
}
