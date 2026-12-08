import type { ComfortLabel, FilmSummary } from "@cinemapick/shared";
import { decadeOf } from "./match";

/**
 * What a user has watched so far, as counts per country, genre and decade.
 * Counts are enough to say how far a film sits from their habits, and they can be
 * computed from a viewing history without storing anything more personal.
 */
export interface Taste {
  readonly countries: Readonly<Record<string, number>>;
  readonly genres: Readonly<Record<string, number>>;
  readonly decades: Readonly<Record<string, number>>;
}

/** A genre or decade counts as familiar once the user has watched this many films in it. */
export const FAMILIAR_AT = 3;

export type Newness = "country" | "genre" | "decade";

/**
 * Lists the ways a film is new to the user. Each dimension is judged separately so the
 * comfort label and the explanation come from the same facts and can never disagree.
 */
export function newnessOf(film: FilmSummary, taste: Taste): Newness[] {
  const result: Newness[] = [];
  if ((taste.countries[film.country] ?? 0) === 0) result.push("country");
  if (!film.genres.some((genre) => (taste.genres[genre] ?? 0) >= FAMILIAR_AT)) result.push("genre");
  if ((taste.decades[decadeOf(film.year)] ?? 0) < FAMILIAR_AT) result.push("decade");
  return result;
}

/** Zero new dimensions is familiar, one is a step further, two or more is a leap. */
export function comfortOf(film: FilmSummary, taste: Taste): ComfortLabel {
  const count = newnessOf(film, taste).length;
  if (count === 0) return "familiar";
  return count === 1 ? "one-step-further" : "leap";
}

/**
 * How much a film leans on genres the user already enjoys, from 0 to 1.
 * Inside a strict filter such as a country this is what orders the list, so the most
 * taste matched films come first without ever breaking the filter.
 */
export function genreAffinity(film: FilmSummary, taste: Taste): number {
  const max = Math.max(1, ...Object.values(taste.genres));
  const best = Math.max(0, ...film.genres.map((genre) => taste.genres[genre] ?? 0));
  return best / max;
}
