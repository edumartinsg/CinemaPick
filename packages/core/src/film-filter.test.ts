import { describe, expect, it } from "vitest";
import type { FilmSummary } from "@cinemapick/shared";
import { NO_LIST_FILTERS, filterFilms, optionsOf } from "./film-filter";

function film(id: string, country: string, year: number, genres: string[], runtimeMinutes: number): FilmSummary {
  return { id, title: id, year, country, genres, director: "Someone", runtimeMinutes };
}

const LIST = [
  film("a", "Brazil", 1998, ["Drama"], 110),
  film("b", "Brazil", 2002, ["Crime", "Drama"], 130),
  film("c", "Iran", 2011, ["Drama", "Thriller"], 95),
];

describe("filterFilms", () => {
  it("returns everything when no filter is set", () => {
    expect(filterFilms(LIST, NO_LIST_FILTERS)).toHaveLength(3);
  });

  it("treats values in one field as alternatives", () => {
    expect(filterFilms(LIST, { ...NO_LIST_FILTERS, genres: ["Crime", "Thriller"] }).map((f) => f.id)).toEqual([
      "b",
      "c",
    ]);
  });

  it("requires every field to match", () => {
    expect(filterFilms(LIST, { ...NO_LIST_FILTERS, countries: ["Brazil"], genres: ["Thriller"] })).toEqual([]);
  });

  it("applies the length limit as strictly shorter", () => {
    expect(filterFilms(LIST, { ...NO_LIST_FILTERS, underMinutes: 110 }).map((f) => f.id)).toEqual(["c"]);
  });
});

describe("optionsOf", () => {
  it("lists only values present in the list", () => {
    const options = optionsOf(LIST);
    expect(options.countries).toEqual(["Brazil", "Iran"]);
    expect(options.decades).toEqual(["1990s", "2000s", "2010s"]);
    expect(options.genres).toEqual(["Crime", "Drama", "Thriller"]);
  });
});
