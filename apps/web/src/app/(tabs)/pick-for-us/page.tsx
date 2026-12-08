import type { Metadata } from "next";
import { ComingSoon } from "@/components/feature/coming-soon";
import { FEATURES } from "@/config/features";

export const metadata: Metadata = { title: FEATURES.pickForUs.label };

/** Placeholder until Pick for us is built. Replace ComingSoon with the real screen and open the feature. */
export default function PickForUsPage() {
  return (
    <ComingSoon
      feature="pickForUs"
      details={[
        "Start a session and share a link. Nobody needs a permanent friend list.",
        "Each person answers their own mood questions. The pick is the film nobody would hate.",
        "Optionally include films you both have on your watchlists.",
        "Nothing is saved unless you both choose to keep it.",
      ]}
    />
  );
}
