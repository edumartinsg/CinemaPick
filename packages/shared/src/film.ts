import { z } from "zod";

/**
 * How far a recommendation sits from the user's taste.
 * It exists so "leave the bubble" is a value the UI can show and the user can control.
 */
export const ComfortLabelSchema = z.enum(["familiar", "one-step-further", "leap"]);
export type ComfortLabel = z.infer<typeof ComfortLabelSchema>;

/**
 * The minimum facts needed to list a film.
 * Heavier data such as synopsis and cast belongs to the film detail contract, so list
 * responses stay small and cacheable.
 */
export const FilmSummarySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  year: z.number().int().min(1888),
  country: z.string().min(1),
  genres: z.array(z.string().min(1)).min(1),
  director: z.string().min(1),
  runtimeMinutes: z.number().int().positive(),
});
export type FilmSummary = z.infer<typeof FilmSummarySchema>;

/**
 * Whether a film satisfies every hard filter or breaks one.
 * A close match must name the filter it breaks, so the UI can never relax a filter silently.
 */
export const MatchSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("exact") }),
  z.object({ kind: z.literal("close"), brokenFilter: z.string().min(1) }),
]);
export type Match = z.infer<typeof MatchSchema>;

/**
 * A film picked for a user, with the reason it was picked.
 * The reason is part of the contract because explainability is a product requirement,
 * not a presentation detail.
 */
export const RecommendationSchema = z.object({
  film: FilmSummarySchema,
  comfort: ComfortLabelSchema,
  match: MatchSchema,
  reason: z.string().min(1),
});
export type Recommendation = z.infer<typeof RecommendationSchema>;
