interface LogoMarkProps {
  className?: string;
  /** Pass a label when the mark stands alone. Next to the wordmark it is decorative. */
  title?: string;
}

/**
 * The Cinemapick mark: a camera drawn from basic shapes, two reels, a body, a lens and a cone.
 * Bauhaus is limited to this mark on purpose, so the rest of the interface can stay calm and flat.
 * It is inline SVG so the colours follow the design tokens and no extra request is needed.
 */
export function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="32" cy="32" r="18" className="fill-brand" />
      <circle cx="74" cy="26" r="24" className="fill-accent" />
      <rect x="18" y="50" width="68" height="46" className="fill-cream" />
      <polygon points="86,73 112,54 112,92" className="fill-brand" />
      <circle cx="52" cy="73" r="13" className="fill-night" />
      <circle cx="52" cy="73" r="5" className="fill-accent" />
    </svg>
  );
}

/** Mark plus the lowercase wordmark, with the second half in the accent colour. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className="h-8 w-10" />
      <span className="font-display text-[22px] font-extrabold tracking-tight">
        cinema<span className="text-accent">pick</span>
      </span>
    </span>
  );
}
