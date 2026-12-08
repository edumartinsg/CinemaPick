import type { ComfortLabel, Recommendation } from "@cinemapick/shared";

export type Adventure = "familiar" | "mixed" | "leap";

export const COMFORT_TEXT: Record<ComfortLabel, string> = {
  familiar: "Familiar",
  "one-step-further": "One step further",
  leap: "Leap",
};

/** Which labels each adventure level allows. "Mixed" allows everything. */
const ALLOWED: Record<Adventure, readonly ComfortLabel[]> = {
  familiar: ["familiar", "one-step-further"],
  mixed: ["familiar", "one-step-further", "leap"],
  leap: ["one-step-further", "leap"],
};

/**
 * Narrows recommendations to the comfort labels the chosen adventure level allows.
 * The user, not the algorithm, decides how far from their taste the list may go.
 */
export function applyAdventure(recommendations: readonly Recommendation[], adventure: Adventure): Recommendation[] {
  const allowed = ALLOWED[adventure];
  return recommendations.filter((item) => allowed.includes(item.comfort));
}
