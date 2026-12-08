import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { CountryFlag } from "@/components/ui/flag";
import { SAMPLE_TOP_IDS, SAMPLE_USER, SAMPLE_WATCHLIST_IDS, findFilm } from "@/data/sample-films";
import {
  BLIND_SPOTS,
  BUBBLE_STATS,
  STATS_UNLOCK_AT,
  TOP_ACTORS,
  TOP_COUNTRIES,
  TOP_DIRECTORS,
  TOP_GENRES,
} from "@/data/sample-profile";
import { ProfileHeader } from "@/features/profile/profile-header";
import { TopFilms } from "@/features/profile/top-films";
import { RankedList } from "@/features/profile/ranked-list";
import { StatBar } from "@/features/profile/stat-bar";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  const topFilms = SAMPLE_TOP_IDS.map(findFilm).filter((film) => film !== undefined);

  return (
    <div className="flex flex-col gap-5 pb-5 lg:p-8">
      <ProfileHeader
        name={SAMPLE_USER.name}
        subtitle={`${SAMPLE_USER.filmsSeen} films seen · ${SAMPLE_WATCHLIST_IDS.length} to watch`}
      />
      <div className="flex flex-col gap-5 px-5 lg:grid lg:grid-cols-2 lg:items-start lg:px-0">
        <div className="lg:col-span-2">
          <TopFilms films={topFilms} />
        </div>

        <Card aria-labelledby="bubble-title">
          <div className="flex flex-col gap-1">
            <h2 id="bubble-title" className="text-[17px] font-bold">
              Your bubble
            </h2>
            <p className="text-[13px] leading-snug text-mist">
              What you have been watching, so you can choose to step out of it.
            </p>
          </div>
          {BUBBLE_STATS.map((stat) => (
            <StatBar key={stat.label} label={stat.label} percent={stat.percent} />
          ))}
        </Card>

        <Card aria-labelledby="directors-title">
          <h2 id="directors-title" className="text-[17px] font-bold">
            Directors you watch most
          </h2>
          <RankedList entries={TOP_DIRECTORS} unit="films" />
        </Card>

        <Card aria-labelledby="actors-title">
          <h2 id="actors-title" className="text-[17px] font-bold">
            Actors you watch most
          </h2>
          <ul className="grid grid-cols-4 gap-2">
            {TOP_ACTORS.map((actor, index) => (
              <li key={index} className="flex flex-col items-center gap-1.5 text-center text-xs">
                <span aria-hidden="true" className="size-14 rounded-full bg-poster" />
                <span>{actor.name}</span>
                <span className="text-mist">{actor.count} films</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card aria-labelledby="mix-title">
          <h2 id="mix-title" className="text-[17px] font-bold">
            Countries and genres
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {TOP_COUNTRIES.map((item) => (
              <li key={item.name}>
                <Chip>
                  <span className="inline-flex items-center gap-1.5">
                    <CountryFlag country={item.name} className="h-3 w-4" />
                    {item.name} {item.count}
                  </span>
                </Chip>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-1.5">
            {TOP_GENRES.map((item) => (
              <li key={item.name}>
                <Chip>
                  <span className="inline-flex items-center gap-1.5">
                    <CountryFlag country={item.name} className="h-3 w-4" />
                    {item.name} {item.count}
                  </span>
                </Chip>
              </li>
            ))}
          </ul>
        </Card>

        <Card tone="accent" aria-labelledby="blind-title">
          <div className="flex flex-col gap-1">
            <h2 id="blind-title" className="text-[17px] font-bold">
              Your blind spots
            </h2>
            <p className="text-[13px] leading-snug text-night/80">
              Places your taste has not been yet. Tap one to start.
            </p>
          </div>
          <ul>
            {BLIND_SPOTS.map((spot) => (
              <li
                key={spot.label}
                className="flex items-center justify-between gap-3 border-b border-night/20 py-3 text-sm last:border-b-0"
              >
                <span>{spot.label}</span>
                <Link href={spot.href} className="min-h-11 content-center text-[13px] font-bold underline">
                  Explore
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <p className="text-[11px] text-mist">
          Stats unlock after {STATS_UNLOCK_AT} films marked as seen. Numbers shown are sample data.
        </p>
      </div>
    </div>
  );
}
