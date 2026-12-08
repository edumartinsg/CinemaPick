import { describe, expect, it } from "vitest";
import type { FilmSummary } from "@cinemapick/shared";
import { classify, decadeOf } from "./match";
import { recommend } from "./recommend";
import { comfortOf, type Taste } from "./taste";

function film(overrides: Partial<FilmSummary> & Pick<FilmSummary, "id">): FilmSummary {
  return {
    title: overrides.id,
    year: 2000,
    country: "Brazil",
    genres: ["Drama"],
    director: "Someone",
    runtimeMinutes: 100,
    ...overrides,
  };
}

const NO_FILTERS = { genres: [], decades: [], countries: [] };
const NO_VIBE = { keywords: [], similar: [] };
const TASTE: Taste = {
  countries: { "United States": 28, Japan: 3 },
  genres: { "Sci Fi": 14, Drama: 12 },
  decades: { "2010s": 14, "2000s": 10, "1990s": 4 },
};

describe("decadeOf", () => {
  it("groups years into the wizard decade labels", () => {
    expect(decadeOf(1949)).toBe("Before 1950");
    expect(decadeOf(1950)).toBe("1950s");
    expect(decadeOf(2021)).toBe("2020s");
  });
});

describe("classify", () => {
  it("never relaxes the country filter", () => {
    const japanese = film({ id: "a", country: "Japan" });
    expect(classify(japanese, { ...NO_FILTERS, countries: ["Brazil"] })).toBeNull();
  });

  it("treats values inside one field as alternatives", () => {
    const korean = film({ id: "a", country: "South Korea" });
    expect(classify(korean, { ...NO_FILTERS, countries: ["Brazil", "South Korea"] })).toEqual({ kind: "exact" });
  });

  it("names the one filter a close match breaks", () => {
    const old = film({ id: "a", year: 1955 });
    expect(classify(old, { ...NO_FILTERS, decades: ["2000s"] })).toEqual({ kind: "close", brokenFilter: "Decade" });
  });

  it("drops a film that breaks two filters", () => {
    const both = film({ id: "a", year: 1955, genres: ["Comedy"] });
    expect(classify(both, { genres: ["Drama"], decades: ["2000s"], countries: [] })).toBeNull();
  });

  it("matches everything when no filter is set", () => {
    expect(classify(film({ id: "a" }), NO_FILTERS)).toEqual({ kind: "exact" });
  });
});

describe("comfortOf", () => {
  it("is familiar when country, genre and decade are all known", () => {
    expect(comfortOf(film({ id: "a", country: "United States", genres: ["Sci Fi"], year: 2014 }), TASTE)).toBe(
      "familiar",
    );
  });

  it("is one step further when a single dimension is new", () => {
    expect(comfortOf(film({ id: "a", country: "Brazil", genres: ["Drama"], year: 1998 }), TASTE)).toBe(
      "one-step-further",
    );
  });

  it("is a leap when two or more dimensions are new", () => {
    expect(comfortOf(film({ id: "a", country: "India", genres: ["Drama"], year: 1955 }), TASTE)).toBe("leap");
  });
});

describe("recommend", () => {
  const films = [
    film({ id: "br-drama", country: "Brazil", genres: ["Drama"] }),
    film({ id: "br-romance", country: "Brazil", genres: ["Romance"] }),
    film({ id: "jp-drama", country: "Japan", genres: ["Drama"] }),
  ];

  it("returns only films from the chosen country", () => {
    const result = recommend({
      films,
      filters: { ...NO_FILTERS, countries: ["Brazil"] },
      vibe: NO_VIBE,
      taste: TASTE,
      excludeIds: new Set(),
    });
    expect(result.map((item) => item.film.id).sort()).toEqual(["br-drama", "br-romance"]);
  });

  it("orders by taste inside the country, so a known genre comes first", () => {
    const result = recommend({
      films,
      filters: { ...NO_FILTERS, countries: ["Brazil"] },
      vibe: NO_VIBE,
      taste: TASTE,
      excludeIds: new Set(),
    });
    expect(result[0]?.film.id).toBe("br-drama");
  });

  it("puts exact matches before close matches", () => {
    const result = recommend({
      films,
      filters: { ...NO_FILTERS, countries: ["Brazil"], genres: ["Romance"] },
      vibe: NO_VIBE,
      taste: TASTE,
      excludeIds: new Set(),
    });
    expect(result.map((item) => item.match.kind)).toEqual(["exact", "close"]);
  });

  it("skips films the user has seen", () => {
    const result = recommend({
      films,
      filters: NO_FILTERS,
      vibe: NO_VIBE,
      taste: TASTE,
      excludeIds: new Set(["br-drama"]),
    });
    expect(result.some((item) => item.film.id === "br-drama")).toBe(false);
  });

  it("lets similar films change order without removing anything", () => {
    const reference = film({ id: "ref", country: "Brazil", genres: ["Romance"], director: "Same" });
    const withSame = [...films, film({ id: "br-same", genres: ["Romance"], director: "Same" })];
    const result = recommend({
      films: withSame,
      filters: { ...NO_FILTERS, countries: ["Brazil"] },
      vibe: { keywords: [], similar: [reference] },
      taste: TASTE,
      excludeIds: new Set(),
    });
    expect(result).toHaveLength(3);
    expect(result[0]?.film.id).toBe("br-same");
  });
});
