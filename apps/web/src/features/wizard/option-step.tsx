"use client";

import type { ReactNode } from "react";
import { ToggleChip } from "@/components/ui/chip";

interface OptionStepProps {
  options: readonly string[];
  selected: readonly string[];
  onToggle: (value: string) => void;
  /** Lets a step decorate its labels, for example with a flag, without a second component. */
  renderLabel?: (option: string) => ReactNode;
}

/** A grid of toggle chips, used for every wizard question that offers a fixed list. */
export function OptionStep({ options, selected, onToggle, renderLabel }: OptionStepProps) {
  return (
    <ul className="grid grid-cols-3 gap-2.5">
      {options.map((option) => (
        <li key={option} className="contents">
          <ToggleChip
            selected={selected.includes(option)}
            onToggle={() => onToggle(option)}
            className="w-full rounded-xl py-3.5 text-sm"
          >
            {renderLabel ? renderLabel(option) : option}
          </ToggleChip>
        </li>
      ))}
    </ul>
  );
}
