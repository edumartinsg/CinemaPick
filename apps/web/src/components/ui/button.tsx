import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "inverse";

const BASE =
  "inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-center font-bold transition-colors disabled:opacity-45";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-night hover:bg-brand-hover",
  secondary: "border border-line bg-plum text-cream",
  inverse: "bg-night text-cream",
};

function classes(variant: Variant, extra?: string): string {
  return `${BASE} ${VARIANTS[variant]} ${extra ?? ""}`.trim();
}

interface VariantProps {
  variant?: Variant;
}

/** A real button, so keyboard and screen reader behaviour comes from the platform. */
export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & VariantProps) {
  return <button type={type} className={classes(variant, className)} {...props} />;
}

/** A link styled as a button, for actions that navigate instead of mutate. */
export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & VariantProps) {
  return <Link className={classes(variant, className)} {...props} />;
}
