/**
 * Adds the value when absent and removes it when present, refusing to grow past the limit.
 * Returning a new array keeps it safe to use directly in React state updates.
 */
export function toggleWithLimit(current: readonly string[], value: string, limit: number): string[] {
  if (current.includes(value)) return current.filter((item) => item !== value);
  if (current.length >= limit) return [...current];
  return [...current, value];
}
