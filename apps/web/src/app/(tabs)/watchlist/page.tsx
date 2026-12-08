import type { Metadata } from "next";
import { SAMPLE_WATCHLIST_IDS, findFilm } from "@/data/sample-films";
import { WatchlistView } from "@/features/watchlist/watchlist-view";

export const metadata: Metadata = { title: "Watchlist" };

export default function WatchlistPage() {
  const films = SAMPLE_WATCHLIST_IDS.map(findFilm).filter((film) => film !== undefined);

  return (
    <div className="flex flex-col gap-4 p-5 lg:p-8">
      <h1 className="text-[26px] font-extrabold">
        Watchlist <span className="text-lg font-medium text-mist">{films.length}</span>
      </h1>
      <WatchlistView films={films} />
    </div>
  );
}
