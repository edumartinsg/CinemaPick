"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/config/brand";

type Feedback = "disliked" | "liked" | "absolute-cinema";

const FEEDBACK: readonly { value: Feedback; label: string }[] = [
  { value: "disliked", label: "Didn't like it" },
  { value: "liked", label: "Liked it" },
  { value: "absolute-cinema", label: "Absolute Cinema" },
];

/**
 * Watchlist toggle and post watch feedback for one film.
 * Feedback is a separate question from the pre watch reaction because it is the strongest
 * taste signal the recommender gets, and Absolute Cinema marks the films that define a taste.
 */
export function FilmActions({ filmTitle }: { filmTitle: string }) {
  const [inWatchlist, setInWatchlist] = useState(true);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  return (
    <>
      <div className="flex gap-2">
        <Button
          className="flex-1"
          variant={inWatchlist ? "primary" : "secondary"}
          aria-pressed={inWatchlist}
          onClick={() => setInWatchlist((value) => !value)}
        >
          {inWatchlist ? "In your watchlist" : "Add to watchlist"}
        </Button>
        <Button variant="secondary" disabled>
          Where to watch
        </Button>
      </div>

      <section aria-labelledby="feedback-title" className="mt-auto flex flex-col gap-3 pb-6">
        <h2 id="feedback-title" className="text-[17px] font-bold">
          You have seen {filmTitle}. How was it?
        </h2>
        <div role="group" aria-labelledby="feedback-title" className="flex gap-2">
          {FEEDBACK.map((option) => {
            const active = feedback === option.value;
            const strong = option.value === "absolute-cinema";
            const tone =
              active || (strong && feedback === null)
                ? "border-brand bg-brand text-night"
                : "border-line bg-plum text-cream";
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFeedback(active ? null : option.value)}
                className={`min-h-12 flex-1 rounded-xl border px-1.5 text-[13px] ${strong ? "font-extrabold" : "font-semibold"} ${tone}`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p className="text-center text-xs text-mist">Your answer tunes what {APP_NAME} picks for you.</p>
      </section>
    </>
  );
}
