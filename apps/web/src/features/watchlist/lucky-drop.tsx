"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FilmSummary } from "@cinemapick/shared";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CountryFlag } from "@/components/ui/flag";
import { Poster } from "@/components/ui/poster";
import { prefersReducedMotion } from "@/lib/motion";

const SPIN_MS = 1100;
const TICK_MS = 85;

/**
 * Picks one film at random from the films it is given. The watchlist screen passes the films that pass the
 * user's current filters, so the pick always respects them. It picks one film at random, with a short slot reel before it settles.
 * The pick is decided inside the click handler and never during render, so server and client
 * output stay identical and hydration cannot mismatch. The result is chosen up front and the
 * reel only decorates the wait, which keeps the outcome independent of animation timing.
 */
export function LuckyDrop({ films }: { films: readonly FilmSummary[] }) {
  const [picked, setPicked] = useState<FilmSummary | null>(null);
  const [reelTitle, setReelTitle] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  const pool = films;
  /** A pick that the filters have since removed is hidden, so the card never contradicts the filters. */
  const shown = picked && films.some((film) => film.id === picked.id) ? picked : null;
  const spinning = reelTitle !== null;

  function clearTimers() {
    timers.current.forEach((id) => window.clearInterval(id));
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }

  useEffect(() => clearTimers, []);

  function drop() {
    if (pool.length === 0 || spinning) return;
    const winner = pool[Math.floor(Math.random() * pool.length)] ?? null;
    if (!winner) return;

    setPicked(null);
    if (prefersReducedMotion()) {
      setPicked(winner);
      return;
    }

    setReelTitle(winner.title);
    timers.current.push(
      window.setInterval(() => {
        setReelTitle(pool[Math.floor(Math.random() * pool.length)]?.title ?? winner.title);
      }, TICK_MS),
    );
    timers.current.push(
      window.setTimeout(() => {
        clearTimers();
        setReelTitle(null);
        setPicked(winner);
      }, SPIN_MS),
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Card className="gap-3 p-4">
        <h2 className="text-lg font-extrabold">Lucky Drop</h2>
        <p className="text-[13px] leading-snug text-mist">
          Can&apos;t decide? We pull one film from your watchlist at random, using the filters above.
        </p>
        <div
          aria-hidden="true"
          className="flex h-11 items-center justify-center overflow-hidden rounded-xl border border-line bg-night px-3 text-center font-display text-base font-bold"
        >
          <span className={spinning ? "text-cream" : "text-mist"}>
            {reelTitle ?? (shown ? shown.title : "Ready when you are")}
          </span>
        </div>
        <Button
          onClick={drop}
          disabled={pool.length === 0 || spinning}
          className={`py-3.5 text-base ${spinning ? "" : "animate-ring"}`}
        >
          {spinning ? "Dropping..." : "Pick for me"}
        </Button>
      </Card>

      <div role="status" aria-live="polite">
        {shown && (
          <Link
            href={`/films/${shown.id}`}
            className="flex animate-drop-in gap-3 rounded-2xl border-2 border-brand bg-plum p-3"
          >
            <Poster title={shown.title} className="h-24 w-16 flex-none" />
            <span className="flex flex-col gap-1">
              <span className="text-xs font-bold text-accent">TONIGHT</span>
              <span className="text-lg font-bold">{shown.title}</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-mist">
                {shown.year} · <CountryFlag country={shown.country} className="h-3 w-4" />
                {shown.country} · {shown.runtimeMinutes} min
              </span>
            </span>
          </Link>
        )}
      </div>

      {pool.length === 0 && (
        <p className="text-xs text-mist">No films match those filters. Clear a filter to drop again.</p>
      )}
    </div>
  );
}
