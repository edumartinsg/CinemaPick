import type { Metadata } from "next";
import Link from "next/link";
import { Chip } from "@/components/ui/chip";
import { findFilm } from "@/data/sample-films";
import { recommendFor } from "@/data/sample-engine";
import { RefineChips } from "@/features/results/refine-chips";
import { ResultsExplorer } from "@/features/results/results-explorer";
import { fromSearchParams } from "@cinemapick/core";

export const metadata: Metadata = { title: "Your picks" };

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function ChipRow({ label, values, strong }: { label: string; values: readonly string[]; strong?: boolean }) {
  if (values.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="w-14 text-[11px] font-bold text-mist">{label}</span>
      {values.map((value) => (
        <Chip key={`${label}-${value}`} strong={strong}>
          {value}
        </Chip>
      ))}
    </div>
  );
}

export default async function ResultsPage({ searchParams }: PageProps) {
  const selection = fromSearchParams(await searchParams);
  const filters = [...selection.genres, ...selection.decades, ...selection.countries];
  const similarTitles = selection.similar
    .map((id) => findFilm(id)?.title)
    .filter((title): title is string => title !== undefined);
  const vibe = [...selection.keywords, ...similarTitles.map((title) => `like ${title}`)];
  const unfiltered = filters.length === 0 && vibe.length === 0;
  const recommendations = recommendFor(selection);
  const places = selection.countries.join(" or ");

  return (
    <div className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between text-sm">
        <Link href="/find" className="inline-flex min-h-11 items-center">
          Edit answers
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center underline">
          Done
        </Link>
      </div>

      <h1 className="text-[26px] font-extrabold">Your picks</h1>

      <div className="flex flex-col gap-1.5">
        {unfiltered ? (
          <p className="text-sm text-mist">No answers given, so these picks follow your taste alone.</p>
        ) : (
          <>
            <ChipRow label="FILTERS" values={filters} strong />
            <ChipRow label="VIBE" values={vibe} />
          </>
        )}
      </div>

      {places && (
        <p className="rounded-xl border border-brand-deep bg-brand-deep/30 p-3 text-[13px] leading-snug">
          Only films from {places}. The country is never relaxed, so nothing from elsewhere will appear here.
        </p>
      )}

      <RefineChips selection={selection} />

      {recommendations.length === 0 ? (
        <p className="text-sm text-mist">
          {places
            ? `The sample catalogue has no unseen films from ${places} that fit. Remove a genre or decade to widen the list.`
            : "Nothing fits those filters. Remove one to widen the list."}
        </p>
      ) : (
        <ResultsExplorer recommendations={recommendations} />
      )}
      <Chip>Sample data</Chip>
    </div>
  );
}
