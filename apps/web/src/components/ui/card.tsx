import type { ComponentProps } from "react";

const TONES = {
  plain: "border-line bg-plum text-cream",
  brand: "border-brand bg-brand text-night",
  deep: "border-brand-deep bg-brand-deep text-cream",
  accent: "border-accent bg-accent text-night",
} as const;

interface CardProps extends ComponentProps<"section"> {
  tone?: "plain" | "brand" | "deep" | "accent";
}

/**
 * The standard grouped block.
 * The brand tone is reserved for the one primary call to action on a screen, because two
 * competing bright blocks make the user hunt for where to start. Deep and accent are quieter
 * highlights for supporting information.
 */
export function Card({ tone = "plain", className, ...props }: CardProps) {
  const palette = TONES[tone];
  return (
    <section className={`flex flex-col gap-3.5 rounded-2xl border p-4 ${palette} ${className ?? ""}`} {...props} />
  );
}
