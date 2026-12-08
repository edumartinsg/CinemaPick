import type { ComponentProps, ReactNode } from "react";

const BASE = "w-fit rounded-full border px-3 py-1.5 text-xs font-medium";

/** A read only label, used for the filters and vibe signals a result list was built from. */
export function Chip({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  const tone = strong ? "border-brand bg-brand text-night" : "border-line bg-plum text-cream";
  return <span className={`${BASE} ${tone}`}>{children}</span>;
}

interface ToggleChipProps extends Omit<ComponentProps<"button">, "onClick"> {
  selected: boolean;
  onToggle: () => void;
}

/** A selectable chip. aria-pressed tells assistive technology the on or off state. */
export function ToggleChip({ selected, onToggle, children, className, ...props }: ToggleChipProps) {
  const tone = selected ? "border-brand bg-brand text-night" : "border-line bg-plum text-cream";
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`${BASE} min-h-11 ${tone} ${className ?? ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
