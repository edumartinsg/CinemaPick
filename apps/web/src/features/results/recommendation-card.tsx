import Link from "next/link";
import type { Recommendation } from "@cinemapick/shared";
import { Poster } from "@/components/ui/poster";
import { COMFORT_TEXT } from "@cinemapick/core";
import { TriageButtons } from "./triage-buttons";

/**
 * One recommended film with the reason it was picked.
 * The comfort label and the reason sit next to the title on purpose, since a pick the
 * user cannot understand is a pick they cannot trust or correct.
 */
export function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const { film, comfort, match, reason } = recommendation;
  const strongBadge = comfort === "leap";

  return (
    <li className="flex flex-col gap-2.5 rounded-2xl border border-line bg-plum p-3">
      <div className="flex gap-3">
        <Link href={`/films/${film.id}`} aria-hidden="true" tabIndex={-1} className="flex-none">
          <Poster className="h-[104px] w-[72px]" />
        </Link>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap gap-1.5">
            <span
              className={`self-start rounded px-1.5 py-0.5 text-[11px] font-bold uppercase ${
                strongBadge ? "bg-brand text-night" : "bg-soft text-cream"
              }`}
            >
              {COMFORT_TEXT[comfort]}
            </span>
            {match.kind === "close" && (
              <span className="self-start rounded border border-line px-1.5 py-0.5 text-[11px] font-bold">
                Breaks filter: {match.brokenFilter}
              </span>
            )}
          </div>
          <Link href={`/films/${film.id}`} className="text-[17px] font-bold">
            {film.title}
          </Link>
          <span className="text-xs text-mist">
            {film.year} · {film.country} · {film.director} · {film.runtimeMinutes} min
          </span>
          <p className="text-xs leading-snug">
            <strong>Why:</strong> {reason}
          </p>
        </div>
      </div>
      <TriageButtons filmTitle={film.title} />
    </li>
  );
}
