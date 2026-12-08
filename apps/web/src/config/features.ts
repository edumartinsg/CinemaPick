/**
 * Feature switches. This file is the only place that decides whether an area of the app is open.
 *
 * To open a feature, change its `status` from "soon" to "live". The navigation, the home screen and
 * the feature's own page all read from here, so nothing else needs to change.
 * Build the real screen inside the page file listed in `href`, then flip the switch.
 */
export type FeatureStatus = "live" | "soon";

export interface Feature {
  readonly status: FeatureStatus;
  /** Short name used in menus and cards. */
  readonly label: string;
  /** One sentence shown on the card and on the coming soon page. */
  readonly summary: string;
  /** Where the feature lives once it is open. */
  readonly href: string;
}

/** Every gated feature. Add a key here when a new gated area is introduced. */
export type FeatureKey = "clubs" | "pickForUs";

export const FEATURES: Record<FeatureKey, Feature> = {
  clubs: {
    status: "soon",
    label: "Film clubs",
    summary: "Small clubs that choose a film together, vote on what comes next and talk about it after.",
    href: "/clubs",
  },
  pickForUs: {
    status: "soon",
    label: "Pick for us",
    summary: "Choose a film with a partner or friends. Everyone answers, and the pick suits all of you.",
    href: "/pick-for-us",
  },
};

export function isLive(key: FeatureKey): boolean {
  return FEATURES[key].status === "live";
}
