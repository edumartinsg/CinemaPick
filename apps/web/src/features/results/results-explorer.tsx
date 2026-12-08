"use client";

import { useId, useState } from "react";
import type { Recommendation } from "@cinemapick/shared";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { applyAdventure, type Adventure } from "@cinemapick/core";
import { RecommendationCard } from "./recommendation-card";

const ADVENTURE_OPTIONS = [
  { value: "familiar", label: "Familiar" },
  { value: "mixed", label: "Mixed" },
  { value: "leap", label: "Leap" },
] as const satisfies readonly { value: Adventure; label: string }[];

/**
 * The interactive part of the results screen.
 * Exact matches always come first and close matches are a separate, labelled section,
 * so a user can see at a glance which results obey their filters and which do not.
 */
export function ResultsExplorer({ recommendations }: { recommendations: readonly Recommendation[] }) {
  const labelId = useId();
  const [adventure, setAdventure] = useState<Adventure>("mixed");
  const [onlyExact, setOnlyExact] = useState(false);

  const visible = applyAdventure(recommendations, adventure);
  const exact = visible.filter((item) => item.match.kind === "exact");
  const close = onlyExact ? [] : visible.filter((item) => item.match.kind === "close");

  return (
    <div className="flex flex-col gap-4">
      <div>
        <span id={labelId} className="text-[13px] font-semibold">
          How far from your comfort zone?
        </span>
        <SegmentedControl labelledBy={labelId} options={ADVENTURE_OPTIONS} value={adventure} onChange={setAdventure} />
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-bold">
          Exact matches <span className="font-medium text-mist">{exact.length}</span>
        </h2>
        <label className="flex min-h-11 items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={onlyExact}
            onChange={(event) => setOnlyExact(event.target.checked)}
            className="size-4"
          />
          Only exact
        </label>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {exact.map((item) => (
          <RecommendationCard key={item.film.id} recommendation={item} />
        ))}
      </ul>
      {exact.length === 0 && <p className="text-sm text-mist">Nothing matches every filter at this comfort level.</p>}

      {close.length > 0 && (
        <>
          <div className="flex flex-col gap-1">
            <h2 className="text-[13px] font-bold">
              Close matches <span className="font-medium text-mist">{close.length}</span>
            </h2>
            <p className="text-xs leading-snug text-mist">
              These break one filter and say which. Turn on Only exact to hide them.
            </p>
          </div>
          <ul className="grid gap-3 md:grid-cols-2">
            {close.map((item) => (
              <RecommendationCard key={item.film.id} recommendation={item} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
