import type { FilmSummary, Match } from "@cinemapick/shared";

/**
 * Hard filters the user set. Values inside one field are alternatives (OR) and the fields
 * together are all required (AND). An empty field means the user did not care about it.
 */
export interface HardFilters {
  readonly genres: readonly string[];
  readonly decades: readonly string[];
  readonly countries: readonly string[];
}

/** Decade labels match the wizard options, so a filter value and a film year compare directly. */
export function decadeOf(year: number): string {
  return year < 1950 ? "Before 1950" : `${Math.floor(year / 10) * 10}s`;
}

function passes(values: readonly string[], wanted: readonly string[]): boolean {
  return wanted.length === 0 || wanted.some((item) => values.includes(item));
}

/**
 * Decides whether a film belongs in the results at all, and how well it fits.
 *
 * Country is never relaxed. Someone who picks Brazil wants Brazilian cinema, and a close match
 * from another country would be a different film shown under the wrong flag. Genre and decade
 * can be relaxed one at a time, and the broken filter is always named so the UI never relaxes
 * anything silently. A film that breaks two filters is dropped because it is no longer close.
 *
 * Returns null when the film must not be shown.
 */
export function classify(film: FilmSummary, filters: HardFilters): Match | null {
  if (!passes([film.country], filters.countries)) return null;

  const broken: string[] = [];
  if (!passes(film.genres, filters.genres)) broken.push("Genre");
  if (!passes([decadeOf(film.year)], filters.decades)) broken.push("Decade");

  const [only] = broken;
  if (broken.length === 0) return { kind: "exact" };
  if (broken.length === 1 && only) return { kind: "close", brokenFilter: only };
  return null;
}
