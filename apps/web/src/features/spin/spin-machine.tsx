"use client";

import { useEffect, useRef, useState } from "react";
import { availableCombos, spin, type Combo } from "@cinemapick/core";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CountryFlag } from "@/components/ui/flag";
import { SAMPLE_FILMS } from "@/data/sample-films";
import { prefersReducedMotion } from "@/lib/motion";

const COMBOS = availableCombos(SAMPLE_FILMS);
const SPIN_MS = 1200;
const TICK_MS = 90;

type Reel = "country" | "decade";

interface ReelViewProps {
  label: string;
  value: string | null;
  locked: boolean;
  canLock: boolean;
  spinning: boolean;
  onToggleLock: () => void;
  country?: boolean;
}

/** One reel. The lock button keeps its value through the next spin. */
function ReelView({ label, value, locked, canLock, spinning, onToggleLock, country }: ReelViewProps) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <span className="text-[11px] font-bold text-mist">{label.toUpperCase()}</span>
      <div
        aria-hidden="true"
        className={`flex h-24 flex-col items-center justify-center gap-1.5 rounded-2xl border bg-night px-2 text-center font-display text-base font-bold ${
          locked ? "border-brand" : "border-line"
        }`}
      >
        {country && value && <CountryFlag country={value} className="h-5 w-7" />}
        <span className={spinning && !locked ? "text-mist" : "text-cream"}>{value ?? "?"}</span>
      </div>
      <button
        type="button"
        aria-pressed={locked}
        disabled={!canLock || spinning}
        onClick={onToggleLock}
        className={`min-h-11 rounded-xl border text-[13px] font-semibold transition-colors disabled:opacity-45 ${
          locked ? "border-brand bg-brand text-night" : "border-line bg-plum text-cream"
        }`}
      >
        {locked ? `${label} locked` : `Lock ${label.toLowerCase()}`}
      </button>
    </div>
  );
}

/**
 * Two reels, one for a country and one for a decade, that only land on pairs the catalogue really has.
 * It merges the old "spin the globe" and "spin the year" ideas: lock the reel you like and spin the other.
 * The result is chosen before the animation starts, so timing never changes the outcome.
 */
export function SpinMachine() {
  const [result, setResult] = useState<Combo | null>(null);
  const [display, setDisplay] = useState<Record<Reel, string | null>>({
    country: null,
    decade: null,
  });
  const [locked, setLocked] = useState<Record<Reel, boolean>>({
    country: false,
    decade: false,
  });
  const [spinning, setSpinning] = useState(false);
  const timers = useRef<number[]>([]);

  function clearTimers() {
    timers.current.forEach((id) => {
      window.clearInterval(id);
      window.clearTimeout(id);
    });
    timers.current = [];
  }

  useEffect(() => clearTimers, []);

  const bothLocked = locked.country && locked.decade;

  function toggle(reel: Reel) {
    setLocked((current) => ({ ...current, [reel]: !current[reel] }));
  }

  function run() {
    if (spinning || bothLocked) return;
    const next = spin(
      COMBOS,
      {
        country: locked.country ? (result?.country ?? undefined) : undefined,
        decade: locked.decade ? (result?.decade ?? undefined) : undefined,
      },
      Math.random,
    );
    if (!next) return;

    if (prefersReducedMotion()) {
      setResult(next);
      setDisplay({ country: next.country, decade: next.decade });
      return;
    }

    setSpinning(true);
    timers.current.push(
      window.setInterval(() => {
        const frame = COMBOS[Math.floor(Math.random() * COMBOS.length)];
        if (!frame) return;
        setDisplay((current) => ({
          country: locked.country ? current.country : frame.country,
          decade: locked.decade ? current.decade : frame.decade,
        }));
      }, TICK_MS),
    );
    timers.current.push(
      window.setTimeout(() => {
        clearTimers();
        setSpinning(false);
        setResult(next);
        setDisplay({ country: next.country, decade: next.decade });
      }, SPIN_MS),
    );
  }

  const href = result
    ? `/results?countries=${encodeURIComponent(result.country)}&decades=${encodeURIComponent(result.decade)}`
    : null;

  return (
    <div className="flex flex-col gap-4">
      <Card className="gap-4 p-4">
        <div className="flex gap-3">
          <ReelView
            label="Country"
            country
            value={display.country}
            locked={locked.country}
            canLock={result !== null}
            spinning={spinning}
            onToggleLock={() => toggle("country")}
          />
          <ReelView
            label="Decade"
            value={display.decade}
            locked={locked.decade}
            canLock={result !== null}
            spinning={spinning}
            onToggleLock={() => toggle("decade")}
          />
        </div>
        <Button
          onClick={run}
          disabled={spinning || bothLocked}
          className={`py-4 text-base ${spinning ? "" : "animate-ring"}`}
        >
          {spinning ? "Spinning..." : result ? "Spin again" : "Spin"}
        </Button>
        {bothLocked && <p className="text-xs text-mist">Both reels are locked. Unlock one to spin again.</p>}
      </Card>

      <div role="status" aria-live="polite">
        {result && href && !spinning && (
          <Card className="animate-drop-in gap-2.5 border-brand">
            <span className="text-xs font-bold text-accent">YOUR DRAW</span>
            <p className="text-lg font-bold">
              {result.country}, {result.decade}
            </p>
            <p className="text-[13px] leading-snug text-mist">
              {result.count} {result.count === 1 ? "film" : "films"} in the catalogue. Only films from {result.country}{" "}
              are shown.
            </p>
            <ButtonLink href={href} className="py-3.5">
              See the films
            </ButtonLink>
          </Card>
        )}
      </div>
    </div>
  );
}
