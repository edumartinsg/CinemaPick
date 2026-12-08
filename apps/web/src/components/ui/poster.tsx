/**
 * Stand in for a film poster.
 * Real artwork arrives with the TMDB catalogue, and keeping the placeholder behind one
 * component means that swap touches this file only.
 */
export function Poster({ title, className }: { title?: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-end rounded-lg bg-poster p-2 text-[11px] leading-tight text-mist ${className ?? ""}`}
    >
      {title}
    </div>
  );
}
