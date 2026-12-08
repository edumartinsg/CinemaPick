import { FEATURES, type FeatureKey } from "@/config/features";
import { SoonBadge } from "./soon-badge";

/**
 * The page body for a feature that is not open yet.
 * Replace the page's use of this component with the real screen when the feature goes live.
 */
export function ComingSoon({ feature, details }: { feature: FeatureKey; details: readonly string[] }) {
  const { label, summary } = FEATURES[feature];
  return (
    <div className="flex flex-col gap-4 p-5 lg:p-8">
      <header className="flex items-center gap-3">
        <h1 className="text-[26px] font-extrabold">{label}</h1>
        <SoonBadge />
      </header>
      <p className="max-w-xl text-sm leading-snug text-mist">{summary}</p>
      <ul className="flex max-w-xl flex-col gap-2 text-[13px] leading-snug">
        {details.map((detail) => (
          <li key={detail} className="rounded-xl border border-line bg-plum p-3.5">
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}
