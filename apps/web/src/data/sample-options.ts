export interface Country {
  readonly code: string;
  readonly name: string;
}

export const GENRES: readonly string[] = [
  "Drama",
  "Comedy",
  "Mystery",
  "Sci Fi",
  "Romance",
  "Horror",
  "Thriller",
  "Animation",
  "Documentary",
  "Crime",
  "Fantasy",
  "War",
];

export const DECADES: readonly string[] = [
  "Before 1950",
  "1950s",
  "1960s",
  "1970s",
  "1980s",
  "1990s",
  "2000s",
  "2010s",
  "2020s",
];

export const COUNTRIES: readonly Country[] = [
  { code: "BR", name: "Brazil" },
  { code: "JP", name: "Japan" },
  { code: "KR", name: "South Korea" },
  { code: "IR", name: "Iran" },
  { code: "FR", name: "France" },
  { code: "MX", name: "Mexico" },
  { code: "IT", name: "Italy" },
  { code: "SN", name: "Senegal" },
  { code: "DK", name: "Denmark" },
  { code: "IN", name: "India" },
];

/** Maximum values per wizard step. One constant keeps the UI hint and the enforcement in sync. */
export const WIZARD_LIMIT = 3;
