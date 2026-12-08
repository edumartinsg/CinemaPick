"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
/** Holds the value when browser storage is blocked, so a choice still applies for the current visit. */
const memory = new Map<string, string>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function read(key: string): string | null {
  const remembered = memory.get(key);
  if (remembered !== undefined) return remembered;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * A string kept in localStorage, readable during render without a flash or a hydration mismatch.
 * The server and the first client render use the fallback, then the stored value takes over.
 * Storage can be blocked, so every access is guarded and an in memory copy keeps the choice working.
 * Use it for light per viewer conveniences only, never for data that must survive or be shared.
 */
export function useStoredValue(key: string, fallback: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
  const set = useCallback(
    (next: string) => {
      memory.set(key, next);
      try {
        window.localStorage.setItem(key, next);
      } catch {
        /* Not remembered across visits, which is acceptable for a convenience. */
      }
      listeners.forEach((listener) => listener());
    },
    [key],
  );
  return [value ?? fallback, set];
}
