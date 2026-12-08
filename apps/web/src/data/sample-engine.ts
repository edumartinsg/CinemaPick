import { recommend, type HardFilters, type WizardSelection } from "@cinemapick/core";
import type { Recommendation } from "@cinemapick/shared";
import { SAMPLE_FILMS, SAMPLE_SEEN_IDS, SAMPLE_TASTE, findFilm } from "./sample-films";

/**
 * Binds the core engine to the sample catalogue and the sample user.
 * When the API exists this file becomes a client call and the screens keep the same two functions.
 */
export function recommendFor(selection: WizardSelection): Recommendation[] {
  const filters: HardFilters = {
    genres: selection.genres,
    decades: selection.decades,
    countries: selection.countries,
  };
  const similar = selection.similar.flatMap((id) => {
    const film = findFilm(id);
    return film ? [film] : [];
  });
  return recommend({
    films: SAMPLE_FILMS,
    filters,
    vibe: { keywords: selection.keywords, similar },
    taste: SAMPLE_TASTE,
    excludeIds: SAMPLE_SEEN_IDS,
  });
}

/** The reason a film would be picked for the sample user with no filters, used on its detail page. */
export function reasonFor(filmId: string): string | undefined {
  const empty: WizardSelection = {
    genres: [],
    decades: [],
    keywords: [],
    similar: [],
    countries: [],
  };
  return recommendFor(empty).find((item) => item.film.id === filmId)?.reason;
}
