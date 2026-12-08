import Link from "next/link";
import { FEATURES, isLive, type FeatureKey } from "@/config/features";
import { SoonBadge } from "./soon-badge";

/**
 * A card that advertises a feature. Open features are links. Locked ones are plain blocks marked
 * as unavailable, so they can be seen but never tapped by mistake.
 */
export function FeatureTile({ feature }: { feature: FeatureKey }) {
  const { label, summary, href } = FEATURES[feature];
  const content = (
    <>
      <span className="flex items-center justify-between gap-3">
        <span className="text-[15px] font-bold">{label}</span>
        {!isLive(feature) && <SoonBadge />}
      </span>
      <span className="text-[13px] leading-snug text-mist">{summary}</span>
    </>
  );
  const base = "flex flex-col gap-1.5 rounded-2xl border border-dashed border-line p-4";

  return isLive(feature) ? (
    <Link href={href} className={`${base} transition-colors hover:border-brand`}>
      {content}
    </Link>
  ) : (
    <div aria-disabled="true" className={`${base} opacity-80`}>
      {content}
    </div>
  );
}
