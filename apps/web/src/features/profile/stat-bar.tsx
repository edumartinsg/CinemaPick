/**
 * One horizontal share bar.
 * It is a meter, not a decoration, so it exposes its value to assistive technology.
 */
export function StatBar({ label, percent }: { label: string; percent: number }) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between text-[13px]">
        <span>{label}</span>
        <span className="font-bold">{clamped}%</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 overflow-hidden rounded-full bg-soft"
      >
        <div className="h-full bg-brand" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
