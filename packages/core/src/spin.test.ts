import { describe, expect, it } from "vitest";
import type { FilmSummary } from "@cinemapick/shared";
import { availableCombos, spin } from "./spin";

function film(id: string, country: string, year: number): FilmSummary {
  return { id, title: id, year, country, genres: ["Drama"], director: "Someone", runtimeMinutes: 100 };
}

const FILMS = [film("a", "Brazil", 1998), film("b", "Brazil", 2002), film("c", "Iran", 2011), film("d", "Iran", 2016)];

describe("availableCombos", () => {
  it("lists only pairs that exist and counts the films in each", () => {
    const combos = availableCombos(FILMS);
    expect(combos).toHaveLength(3);
    expect(combos.find((c) => c.country === "Iran" && c.decade === "2010s")?.count).toBe(2);
  });
});

describe("spin", () => {
  const combos = availableCombos(FILMS);

  it("respects a locked country for any random value", () => {
    for (const roll of [0, 0.5, 0.99]) {
      expect(spin(combos, { country: "Brazil" }, () => roll)?.country).toBe("Brazil");
    }
  });

  it("returns null when the locks cannot both be satisfied", () => {
    expect(spin(combos, { country: "Brazil", decade: "2010s" }, () => 0)).toBeNull();
  });

  it("never reads past the end of the pool", () => {
    expect(spin(combos, {}, () => 1)).not.toBeNull();
  });
});
