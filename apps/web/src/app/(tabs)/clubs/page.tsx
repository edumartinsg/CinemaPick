import type { Metadata } from "next";
import { ComingSoon } from "@/components/feature/coming-soon";
import { FEATURES } from "@/config/features";

export const metadata: Metadata = { title: FEATURES.clubs.label };

/** Placeholder until film clubs are built. Replace ComingSoon with the real screen and open the feature. */
export default function ClubsPage() {
  return (
    <ComingSoon
      feature="clubs"
      details={[
        "Private clubs first. Public clubs come later, once moderation tools exist.",
        "Members suggest films, everyone votes in a poll, and the club watches together over a season.",
        "A forum for each club, with spoiler safe threads. No chat and no private messages.",
        "Notifications only for a new forum message, a film chosen or a poll opening.",
      ]}
    />
  );
}
