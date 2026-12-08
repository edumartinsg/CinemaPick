"use client";

interface Option<T extends string> {
  readonly value: T;
  readonly label: string;
}

interface SegmentedControlProps<T extends string> {
  /** Id of the element that names this control, so screen readers announce the group. */
  labelledBy: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Pick exactly one of a few options. Generic so callers keep their own literal union type. */
export function SegmentedControl<T extends string>({ labelledBy, options, value, onChange }: SegmentedControlProps<T>) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="mt-1.5 flex rounded-xl bg-soft p-0.5">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`min-h-11 flex-1 rounded-[10px] text-[13px] ${
              active ? "bg-brand font-bold text-night" : "font-medium"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
