import type { Metadata } from "next";
import Link from "next/link";
import { CountryFlag } from "@/components/ui/flag";
import { Card } from "@/components/ui/card";
import { COUNTRIES } from "@/data/sample-options";

export const metadata: Metadata = { title: "Explore the world" };

export default function ExplorePage() {
  return (
    <div className="flex flex-col gap-4 p-5">
      <header className="flex flex-col gap-2">
        <h1 className="text-[26px] font-extrabold">Explore the world</h1>
        <p className="text-sm leading-snug text-mist">Pick a country and start with films people there love.</p>
      </header>

      <Card tone="deep" className="gap-1 p-3.5">
        <span className="text-xs text-cream">YOUR MAP SO FAR</span>
        <span className="text-[15px] font-bold">You have watched films from 4 countries. 186 left to explore.</span>
      </Card>

      <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
        {COUNTRIES.map((country) => (
          <li key={country.code}>
            <Link
              href={`/results?countries=${encodeURIComponent(country.name)}`}
              className="flex min-h-11 flex-col gap-2 rounded-xl border border-line bg-plum p-3 transition-colors hover:border-brand"
            >
              <span className="flex h-11 items-center justify-center rounded-md bg-night">
                <CountryFlag country={country.code} className="h-7 w-10" />
              </span>
              <span className="text-[13px] font-semibold">{country.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/spin"
        className="flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-line p-3.5 transition-colors hover:border-brand"
      >
        <span className="flex flex-col gap-0.5">
          <span className="text-[15px] font-bold">Spin</span>
          <span className="text-xs text-mist">Let chance pick a country and a decade.</span>
        </span>
        <span aria-hidden="true" className="text-lg text-brand">
          &rarr;
        </span>
      </Link>
    </div>
  );
}
