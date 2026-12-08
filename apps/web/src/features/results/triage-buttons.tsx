"use client";

import { useState } from "react";

type Triage = "want" | "not-interested" | "seen";

const ACTIONS: readonly { value: Triage; label: string }[] = [
  { value: "want", label: "Want to watch" },
  { value: "not-interested", label: "Not interested" },
  { value: "seen", label: "Seen it" },
];

/**
 * The reaction to a film the user has not watched yet.
 * Three explicit answers are used because "not interested" and "seen it and disliked it"
 * mean very different things to the recommender and must never share one button.
 */
export function TriageButtons({ filmTitle }: { filmTitle: string }) {
  const [choice, setChoice] = useState<Triage | null>(null);

  return (
    <div role="group" aria-label={`Your reaction to ${filmTitle}`} className="flex gap-1.5">
      {ACTIONS.map((action) => {
        const active = choice === action.value;
        const tone = active ? "border-brand bg-brand text-night" : "border-line bg-plum text-cream";
        return (
          <button
            key={action.value}
            type="button"
            aria-pressed={active}
            onClick={() => setChoice(active ? null : action.value)}
            className={`min-h-11 flex-1 rounded-lg border px-1 text-xs font-semibold ${tone}`}
          >
            {action.label}
          </button>
        );
      })}
    </div>
  );
}
