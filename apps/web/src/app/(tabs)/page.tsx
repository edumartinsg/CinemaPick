import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/brand/logo";
import { CountryFlag } from "@/components/ui/flag";
import { Chip } from "@/components/ui/chip";
import { Poster } from "@/components/ui/poster";
import { SAMPLE_USER, SAMPLE_WATCHLIST_IDS, findFilm } from "@/data/sample-films";
import { COUNTRIES } from "@/data/sample-options";
import { FIND_ACTION } from "@/config/brand";
import { FeatureTile } from "@/components/feature/feature-tile";

const SHORTCUT_COUNTRIES = COUNTRIES.slice(0, 6);
const RECENT_PICK_IDS = ["drive-my-car", "central-station", "a-separation"] as const;

export default function HomePage() {
  const recent = RECENT_PICK_IDS.map(findFilm).filter((film) => film !== undefined);

  return (
    <div className="flex flex-col gap-6 p-5">
      <header className="flex items-center justify-between lg:justify-end">
        <Logo className="lg:hidden" />
        <Link
          href="/profile"
          aria-label="Open your profile"
          className="flex size-11 items-center justify-center rounded-full bg-brand-deep font-bold text-cream"
        >
          {SAMPLE_USER.name.charAt(0)}
        </Link>
      </header>

      <Card tone="brand" aria-labelledby="hero-title" className="gap-3 p-6">
        <span className="text-[13px] text-night/80">Welcome back, {SAMPLE_USER.name}</span>
        <h1 id="hero-title" className="text-[26px] leading-tight font-bold">
          What are we watching tonight?
        </h1>
        <p className="text-sm leading-snug text-night/80">
          Answer a few quick questions, or skip them all and let your taste decide.
        </p>
        <ButtonLink href="/find" variant="inverse" className="mt-2 py-4 text-lg">
          {FIND_ACTION}
        </ButtonLink>
      </Card>

      <section aria-labelledby="explore-title" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 id="explore-title" className="text-[17px] font-bold">
            Explore the world
          </h2>
          <Link href="/explore" className="text-[13px] underline">
            See all
          </Link>
        </div>
        <ul className="flex flex-wrap gap-2">
          {SHORTCUT_COUNTRIES.map((country) => (
            <li key={country.code}>
              <Link
                href={`/results?countries=${encodeURIComponent(country.name)}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-plum px-3.5 text-[13px]"
              >
                <CountryFlag country={country.code} />
                {country.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Card className="flex-row items-center gap-3.5">
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="text-base font-bold">Lucky Drop</h2>
          <p className="text-[13px] leading-snug text-mist">
            {SAMPLE_WATCHLIST_IDS.length} films waiting in your watchlist. Let chance decide.
          </p>
        </div>
        <ButtonLink href="/watchlist" className="text-sm">
          Drop one
        </ButtonLink>
      </Card>

      <section aria-labelledby="together-title" className="flex flex-col gap-3">
        <h2 id="together-title" className="text-[17px] font-bold">
          Better together
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <FeatureTile feature="clubs" />
          <FeatureTile feature="pickForUs" />
        </div>
      </section>

      <section aria-labelledby="recent-title" className="flex flex-col gap-3">
        <h2 id="recent-title" className="text-[17px] font-bold">
          Your recent picks
        </h2>
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
          {recent.map((film) => (
            <li key={film.id}>
              <Link href={`/films/${film.id}`} aria-label={film.title}>
                <Poster title={film.title} className="h-36" />
              </Link>
            </li>
          ))}
        </ul>
        <Chip>Sample data</Chip>
      </section>
    </div>
  );
}
