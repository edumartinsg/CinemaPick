import type { FilmSummary } from "@cinemapick/shared";
import type { Taste } from "@cinemapick/core";

/*
 * Placeholder catalogue. It lets every screen render before the API exists.
 * When the API ships, this module is replaced by a typed client built on the shared
 * contracts, and no component should need to change. Recommendations are not stored here,
 * they are computed from this catalogue by the core engine (see sample-engine.ts).
 */

type Row = readonly [
  id: string,
  title: string,
  year: number,
  country: string,
  genres: string,
  director: string,
  minutes: number,
];

const ROWS: readonly Row[] = [
  ["drive-my-car", "Drive My Car", 2021, "Japan", "Drama", "Ryusuke Hamaguchi", 179],
  ["spirited-away", "Spirited Away", 2001, "Japan", "Animation,Fantasy", "Hayao Miyazaki", 125],
  ["tokyo-story", "Tokyo Story", 1953, "Japan", "Drama", "Yasujiro Ozu", 136],
  ["shoplifters", "Shoplifters", 2018, "Japan", "Drama,Crime", "Hirokazu Kore-eda", 121],
  ["seven-samurai", "Seven Samurai", 1954, "Japan", "Drama,War", "Akira Kurosawa", 207],
  ["burning", "Burning", 2018, "South Korea", "Drama,Mystery,Thriller", "Lee Chang-dong", 148],
  ["memories-of-murder", "Memories of Murder", 2003, "South Korea", "Crime,Mystery,Thriller", "Bong Joon Ho", 131],
  ["oldboy", "Oldboy", 2003, "South Korea", "Mystery,Thriller", "Park Chan-wook", 120],
  ["poetry", "Poetry", 2010, "South Korea", "Drama,Mystery", "Lee Chang-dong", 139],
  ["close-up", "Close-Up", 1990, "Iran", "Drama,Documentary", "Abbas Kiarostami", 98],
  ["a-separation", "A Separation", 2011, "Iran", "Drama,Thriller", "Asghar Farhadi", 123],
  ["taste-of-cherry", "Taste of Cherry", 1997, "Iran", "Drama", "Abbas Kiarostami", 95],
  ["the-salesman", "The Salesman", 2016, "Iran", "Drama,Thriller", "Asghar Farhadi", 125],
  ["central-station", "Central Station", 1998, "Brazil", "Drama", "Walter Salles", 110],
  ["city-of-god", "City of God", 2002, "Brazil", "Crime,Drama", "Fernando Meirelles", 130],
  ["bacurau", "Bacurau", 2019, "Brazil", "Thriller,Mystery", "Kleber Mendonca Filho", 131],
  ["aquarius", "Aquarius", 2016, "Brazil", "Drama", "Kleber Mendonca Filho", 146],
  ["black-orpheus", "Black Orpheus", 1959, "Brazil", "Drama,Romance", "Marcel Camus", 107],
  ["cleo-from-5-to-7", "Cléo from 5 to 7", 1962, "France", "Drama", "Agnès Varda", 90],
  ["amelie", "Amélie", 2001, "France", "Comedy,Romance", "Jean-Pierre Jeunet", 122],
  ["portrait-of-a-lady-on-fire", "Portrait of a Lady on Fire", 2019, "France", "Drama,Romance", "Céline Sciamma", 122],
  ["la-haine", "La Haine", 1995, "France", "Crime,Drama", "Mathieu Kassovitz", 98],
  ["pather-panchali", "Pather Panchali", 1955, "India", "Drama", "Satyajit Ray", 125],
  ["the-lunchbox", "The Lunchbox", 2013, "India", "Drama,Romance", "Ritesh Batra", 104],
  ["touki-bouki", "Touki Bouki", 1973, "Senegal", "Drama", "Djibril Diop Mambety", 85],
  ["atlantics", "Atlantics", 2019, "Senegal", "Drama,Fantasy,Romance", "Mati Diop", 104],
  ["y-tu-mama-tambien", "Y Tu Mamá También", 2001, "Mexico", "Drama,Comedy", "Alfonso Cuarón", 106],
  ["pans-labyrinth", "Pan's Labyrinth", 2006, "Mexico", "Fantasy,War,Drama", "Guillermo del Toro", 118],
  ["roma", "Roma", 2018, "Mexico", "Drama", "Alfonso Cuarón", 135],
  ["bicycle-thieves", "Bicycle Thieves", 1948, "Italy", "Drama", "Vittorio De Sica", 89],
  ["cinema-paradiso", "Cinema Paradiso", 1988, "Italy", "Drama,Romance", "Giuseppe Tornatore", 155],
  ["the-great-beauty", "The Great Beauty", 2013, "Italy", "Drama", "Paolo Sorrentino", 142],
  ["the-hunt", "The Hunt", 2012, "Denmark", "Drama,Thriller", "Thomas Vinterberg", 115],
  ["another-round", "Another Round", 2020, "Denmark", "Drama,Comedy", "Thomas Vinterberg", 117],
  ["interstellar", "Interstellar", 2014, "United States", "Sci Fi,Drama", "Christopher Nolan", 169],
  ["arrival", "Arrival", 2016, "United States", "Sci Fi,Drama", "Denis Villeneuve", 116],
  ["blade-runner-2049", "Blade Runner 2049", 2017, "United States", "Sci Fi,Thriller", "Denis Villeneuve", 164],
  ["prisoners", "Prisoners", 2013, "United States", "Thriller,Crime,Mystery", "Denis Villeneuve", 153],
  ["zodiac", "Zodiac", 2007, "United States", "Crime,Mystery,Thriller", "David Fincher", 157],
  ["the-prestige", "The Prestige", 2006, "United Kingdom", "Mystery,Sci Fi,Drama", "Christopher Nolan", 130],
];

export const SAMPLE_FILMS: readonly FilmSummary[] = ROWS.map(
  ([id, title, year, country, genres, director, runtimeMinutes]) => ({
    id,
    title,
    year,
    country,
    genres: genres.split(","),
    director,
    runtimeMinutes,
  }),
);

const byId = new Map(SAMPLE_FILMS.map((film) => [film.id, film]));

export function findFilm(id: string): FilmSummary | undefined {
  return byId.get(id);
}

/** What the sample user has watched, as counts. The real app derives this from their viewing history. */
export const SAMPLE_TASTE: Taste = {
  countries: {
    "United States": 28,
    "United Kingdom": 4,
    Japan: 3,
    "South Korea": 3,
  },
  genres: { "Sci Fi": 14, Drama: 12, Thriller: 9, Animation: 3, Mystery: 2 },
  decades: {
    "2010s": 14,
    "2000s": 10,
    "2020s": 6,
    "1990s": 4,
    "1980s": 2,
    "1970s": 1,
    "1960s": 1,
  },
};

/** Films the sample user has watched. They are never recommended again. */
export const SAMPLE_SEEN_IDS: ReadonlySet<string> = new Set([
  "drive-my-car",
  "interstellar",
  "arrival",
  "spirited-away",
  "memories-of-murder",
]);

export const SAMPLE_WATCHLIST_IDS: readonly string[] = [
  "burning",
  "close-up",
  "city-of-god",
  "cleo-from-5-to-7",
  "touki-bouki",
  "a-separation",
  "portrait-of-a-lady-on-fire",
  "the-lunchbox",
];

/** The sample user's top films in rank order. The real list is saved from the onboarding picker. */
export const SAMPLE_TOP_IDS: readonly string[] = [
  "interstellar",
  "spirited-away",
  "drive-my-car",
  "arrival",
  "memories-of-murder",
  "blade-runner-2049",
  "the-prestige",
  "zodiac",
  "prisoners",
  "oldboy",
];

export const SAMPLE_USER = { name: "Eduardo", filmsSeen: 38 } as const;
