import { FEATURES, isLive, type FeatureKey } from "@/config/features";

export interface NavItem {
  readonly href: string;
  readonly label: string;
  /** Phones have room for five tabs, so only the core areas appear in the bottom bar. */
  readonly inBottomBar: boolean;
  /** When set, the item is locked until that feature is live in config/features.ts. */
  readonly feature?: FeatureKey;
}

/**
 * The top level areas of the app. One list feeds both the bottom bar on phones and the side bar
 * on larger screens, so the two can never drift apart.
 * Feature items take their label and address from config/features.ts and unlock with it.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Home", inBottomBar: true },
  { href: "/explore", label: "Explore", inBottomBar: true },
  { href: "/spin", label: "Spin", inBottomBar: true },
  { href: "/watchlist", label: "Watchlist", inBottomBar: true },
  { href: FEATURES.clubs.href, label: FEATURES.clubs.label, inBottomBar: false, feature: "clubs" },
  { href: FEATURES.pickForUs.href, label: FEATURES.pickForUs.label, inBottomBar: false, feature: "pickForUs" },
  { href: "/profile", label: "Profile", inBottomBar: true },
];

/** True when the item points at a feature that is not open yet. */
export function isLocked(item: NavItem): boolean {
  return item.feature !== undefined && !isLive(item.feature);
}

/** True when the item should look active for the current path. Home matches only the exact root. */
export function isActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
