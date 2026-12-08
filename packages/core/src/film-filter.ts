import type { FilmSummary } from "@cinemapick/shared";
import { decadeOf } from "./match";

/** Filters for a list the user already owns, such as a watchlist. Empty means no restriction. */
export interface ListFilters {
  readonly genres: readonly string[];
  readonly countries: readonly string[];
  readonly decades: readonly string[];
  /** Films must be strictly shorter than this many minutes. */
  readonly underMinutes?: number;
}

export const NO_LIST_FILTERS: ListFilters = { genres: [], countries: [], decades: [] };

/**
 * Keeps films that satisfy every filter. Values inside one field are alternatives and the fields
 * together are all required, the same rule the recommender uses, so filters feel the same everywhere.
 * Unlike the recommender there are no close matches here, because a list the user owns should never
 * show a film that breaks the filter they just set.
 */
export function filterFilms(films: readonly FilmSummary[], filters: ListFilters): FilmSummary[] {
  return films.filter(
    (film) =>
      (filters.genres.length === 0 || filters.genres.some((genre) => film.genres.includes(genre))) &&
      (filters.countries.length === 0 || filters.countries.includes(film.country)) &&
      (filters.decades.length === 0 || filters.decades.includes(decadeOf(film.year))) &&
      (filters.underMinutes === undefined || film.runtimeMinutes < filters.underMinutes),
  );
}

export interface ListOptions {
  readonly genres: string[];
  readonly countries: string[];
  readonly decades: string[];
}

/** The values that actually occur in a list, so the UI never offers a filter that would empty it. */
export function optionsOf(films: readonly FilmSummary[]): ListOptions {
  const genres = new Set<string>();
  const countries = new Set<string>();
  const decades = new Set<string>();
  for (const film of films) {
    film.genres.forEach((genre) => genres.add(genre));
    countries.add(film.country);
    decades.add(decadeOf(film.year));
  }
  return {
    genres: [...genres].sort(),
    countries: [...countries].sort(),
    decades: [...decades].sort(),
  };
}
