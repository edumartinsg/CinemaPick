/**
 * The curated banner library. Users choose from these and never upload, which keeps every banner on
 * brand and removes the need to moderate images. Each banner is data, drawn by the Banner component,
 * so adding one is adding an entry here. The colours come from the design tokens.
 */
export type BannerMotif = "reels" | "stripes" | "frames" | "dusk" | "dots" | "arcs" | "diagonal" | "blocks";

export interface BannerDefinition {
  readonly id: string;
  readonly name: string;
  readonly motif: BannerMotif;
  readonly base: string;
  readonly first: string;
  readonly second: string;
}

export const BANNERS: readonly BannerDefinition[] = [
  {
    id: "reels",
    name: "Reels",
    motif: "reels",
    base: "#211330",
    first: "#2bc16e",
    second: "#b792e8",
  },
  {
    id: "curtain",
    name: "Curtain",
    motif: "stripes",
    base: "#110816",
    first: "#3f2656",
    second: "#b792e8",
  },
  {
    id: "frames",
    name: "Frames",
    motif: "frames",
    base: "#0e7a43",
    first: "#2bc16e",
    second: "#f5f1f7",
  },
  {
    id: "dusk",
    name: "Dusk",
    motif: "dusk",
    base: "#3f2656",
    first: "#b792e8",
    second: "#2bc16e",
  },
  {
    id: "dots",
    name: "Projector",
    motif: "dots",
    base: "#110816",
    first: "#2bc16e",
    second: "#3f2656",
  },
  {
    id: "arcs",
    name: "Spotlight",
    motif: "arcs",
    base: "#2e1b42",
    first: "#b792e8",
    second: "#0e7a43",
  },
  {
    id: "diagonal",
    name: "Matinee",
    motif: "diagonal",
    base: "#211330",
    first: "#b792e8",
    second: "#3f2656",
  },
  {
    id: "blocks",
    name: "Bauhaus",
    motif: "blocks",
    base: "#f5f1f7",
    first: "#2bc16e",
    second: "#b792e8",
  },
];

export const DEFAULT_BANNER_ID = "reels";

export function findBanner(id: string | null | undefined): BannerDefinition {
  return BANNERS.find((banner) => banner.id === id) ?? BANNERS[0]!;
}
