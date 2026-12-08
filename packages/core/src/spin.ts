import type { FilmSummary } from "@cinemapick/shared";
import { decadeOf } from "./match";

/** A country and decade that have at least one film in the catalogue. */
export interface Combo {
  readonly country: string;
  readonly decade: string;
  readonly count: number;
}

/** Values the user has locked. A locked reel keeps its value while the other one spins. */
export interface SpinLocks {
  readonly country?: string;
  readonly decade?: string;
}

/**
 * Lists every country and decade pair that really exists in the catalogue, with how many films it holds.
 * Spinning only over real pairs means a result is never an empty page.
 */
export function availableCombos(films: readonly FilmSummary[]): Combo[] {
  const counts = new Map<string, Combo>();
  for (const film of films) {
    const decade = decadeOf(film.year);
    const key = `${film.country}|${decade}`;
    const existing = counts.get(key);
    counts.set(key, { country: film.country, decade, count: (existing?.count ?? 0) + 1 });
  }
  return [...counts.values()];
}

/**
 * Picks a random pair that respects the locks.
 * The random source is a parameter so tests are deterministic and a client can use any generator.
 * Returns null when no pair satisfies the locks, so the caller can say so instead of showing nothing.
 */
export function spin(combos: readonly Combo[], locks: SpinLocks, random: () => number): Combo | null {
  const pool = combos.filter(
    (combo) =>
      (locks.country === undefined || combo.country === locks.country) &&
      (locks.decade === undefined || combo.decade === locks.decade),
  );
  if (pool.length === 0) return null;
  const index = Math.min(pool.length - 1, Math.floor(random() * pool.length));
  return pool[index] ?? null;
}
