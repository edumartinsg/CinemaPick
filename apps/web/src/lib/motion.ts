/** True when the user asked their system for less motion. Browser only, call it from event handlers and effects. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
