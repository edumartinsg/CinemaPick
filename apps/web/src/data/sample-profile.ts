export interface BubbleStat {
  readonly label: string;
  readonly percent: number;
}

export interface RankedEntry {
  readonly name: string;
  readonly count: number;
}

export const BUBBLE_STATS: readonly BubbleStat[] = [
  { label: "Made in the United States", percent: 73 },
  { label: "Made after 2000", percent: 81 },
  { label: "Popular films (top 5%)", percent: 64 },
  { label: "Spoken in English", percent: 78 },
];

export const TOP_DIRECTORS: readonly RankedEntry[] = [
  { name: "Christopher Nolan", count: 5 },
  { name: "Denis Villeneuve", count: 4 },
  { name: "Hayao Miyazaki", count: 3 },
  { name: "David Fincher", count: 3 },
];

export const TOP_ACTORS: readonly RankedEntry[] = [
  { name: "Actor name", count: 6 },
  { name: "Actor name", count: 5 },
  { name: "Actor name", count: 4 },
  { name: "Actor name", count: 4 },
];

export const TOP_COUNTRIES: readonly RankedEntry[] = [
  { name: "United States", count: 28 },
  { name: "UK", count: 4 },
  { name: "Japan", count: 3 },
  { name: "South Korea", count: 3 },
];

export const TOP_GENRES: readonly RankedEntry[] = [
  { name: "Sci Fi", count: 14 },
  { name: "Drama", count: 12 },
  { name: "Thriller", count: 9 },
  { name: "Animation", count: 3 },
];

export const BLIND_SPOTS: readonly { label: string; href: string }[] = [
  { label: "No films from Africa", href: "/explore" },
  {
    label: "Nothing made before 1970",
    href: "/results?decades=1950s&decades=1960s",
  },
  { label: "No documentaries yet", href: "/results?genres=Documentary" },
];

/** Stats mean little below this many seen films, so the UI says when they unlock. */
export const STATS_UNLOCK_AT = 10;
