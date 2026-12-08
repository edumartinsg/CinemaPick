"use client";

import { useRouter } from "next/navigation";

/**
 * Returns to the previous screen in history.
 * History is used, not a fixed link, because a film can be reached from results,
 * the watchlist or the home screen and the user expects to land where they came from.
 */
export function BackButton({ className }: { className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={`inline-flex min-h-11 items-center rounded-full bg-plum px-4 text-[13px] ${className ?? ""}`}
    >
      Back
    </button>
  );
}
