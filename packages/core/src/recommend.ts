import type { ComfortLabel, FilmSummary, Recommendation } from "@cinemapick/shared";
import { classify, decadeOf, type HardFilters } from "./match";
import { comfortOf, genreAffinity, newnessOf, type Taste } from "./taste";

/** Signals that only change the order of results and never remove a film. */
export interface Vibe {
  readonly keywords: readonly string[];
  readonly similar: readonly FilmSummary[];
}

export interface RecommendInput {
  readonly films: readonly FilmSummary[];
  readonly filters: HardFilters;
  readonly vibe: Vibe;
  readonly taste: Taste;
  /** Films the user has already seen are never recommended. */
  readonly excludeIds: ReadonlySet<string>;
}

function vibeBoost(film: FilmSummary, vibe: Vibe): number {
  let boost = 0;
  for (const reference of vibe.similar) {
    if (reference.id === film.id) continue;
    if (reference.director === film.director) boost += 1.5;
    const shared = film.genres.filter((genre) => reference.genres.includes(genre)).length;
    boost += Math.min(shared, 2) * 0.6;
    if (reference.country === film.country) boost += 0.4;
  }
  for (const keyword of vibe.keywords.map((item) => item.toLowerCase())) {
    const inTitle = film.title.toLowerCase().includes(keyword);
    const inGenre = film.genres.some((genre) => genre.toLowerCase() === keyword);
    if (inTitle || inGenre) boost += 0.8;
  }
  return boost;
}

function strongestGenre(film: FilmSummary, taste: Taste): string {
  const ranked = [...film.genres].sort((a, b) => (taste.genres[b] ?? 0) - (taste.genres[a] ?? 0));
  return ranked[0] ?? film.genres[0] ?? "film";
}

/**
 * Builds the explanation from templates, never from a model.
 * The words come from the same facts that produced the comfort label, so an explanation
 * cannot claim something the ranking did not use. A model can polish this later.
 */
export function explain(film: FilmSummary, comfort: ComfortLabel, taste: Taste, vibe: Vibe): string {
  const genre = strongestGenre(film, taste).toLowerCase();
  const era = decadeOf(film.year);
  const newness = newnessOf(film, taste);

  let first: string;
  if (comfort === "familiar") {
    first = `Close to what you already enjoy, a ${genre} film from ${film.country}.`;
  } else if (comfort === "one-step-further") {
    const only = newness[0];
    first =
      only === "country"
        ? `A ${genre} film from ${film.country}, a country you have not watched yet.`
        : only === "decade"
          ? `A ${genre} film from the ${era}, an era you rarely watch.`
          : `A ${genre} film, a genre you rarely watch.`;
  } else {
    first = `A real step away from your usual taste, ${film.country} and the ${era} are both new to you.`;
  }

  const sameDirector = vibe.similar.find((item) => item.director === film.director && item.id !== film.id);
  if (sameDirector) return `${first} Same director as ${sameDirector.title}.`;
  const related = vibe.similar.find((item) => item.id !== film.id && item.genres.some((g) => film.genres.includes(g)));
  if (related) return `${first} It sits close to ${related.title}.`;
  const keyword = vibe.keywords.find((item) => vibeBoost(film, { keywords: [item], similar: [] }) > 0);
  return keyword ? `${first} It matches your keyword "${keyword}".` : first;
}

/**
 * Filters, labels and orders films for one user.
 * Exact matches always come before close matches. Inside each group the order is taste
 * affinity plus vibe, so hard filters decide what appears and taste decides what comes first.
 */
export function recommend(input: RecommendInput): Recommendation[] {
  const scored = [];
  for (const film of input.films) {
    if (input.excludeIds.has(film.id)) continue;
    const match = classify(film, input.filters);
    if (!match) continue;
    const comfort = comfortOf(film, input.taste);
    scored.push({
      recommendation: {
        film,
        comfort,
        match,
        reason: explain(film, comfort, input.taste, input.vibe),
      },
      score: genreAffinity(film, input.taste) + vibeBoost(film, input.vibe),
    });
  }

  scored.sort((a, b) => {
    const exactA = a.recommendation.match.kind === "exact" ? 0 : 1;
    const exactB = b.recommendation.match.kind === "exact" ? 0 : 1;
    if (exactA !== exactB) return exactA - exactB;
    if (b.score !== a.score) return b.score - a.score;
    return a.recommendation.film.title.localeCompare(b.recommendation.film.title);
  });
  return scored.map((item) => item.recommendation);
}
