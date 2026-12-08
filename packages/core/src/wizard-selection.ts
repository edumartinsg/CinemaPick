/**
 * What the user answered in the question wizard.
 * Every field is optional by design: skipping all of them must still produce picks.
 */
export interface WizardSelection {
  readonly genres: readonly string[];
  readonly decades: readonly string[];
  readonly keywords: readonly string[];
  readonly similar: readonly string[];
  readonly countries: readonly string[];
}

export const EMPTY_SELECTION: WizardSelection = {
  genres: [],
  decades: [],
  keywords: [],
  similar: [],
  countries: [],
};

type RawSearchParams = Record<string, string | string[] | undefined>;

const FIELDS = ["genres", "decades", "keywords", "similar", "countries"] as const;

function asList(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

/**
 * Flattens the selection into key and value pairs using repeated keys.
 * Repeated keys avoid inventing a delimiter that free text keywords could contain.
 * Plain pairs are returned instead of a URLSearchParams so this code runs unchanged in a web
 * page, a server and a React Native app. The web app turns the pairs into a results URL, which
 * makes results shareable and keeps them across a refresh. A mobile app can pass them as route params.
 */
export function toQueryEntries(selection: WizardSelection): [string, string][] {
  const entries: [string, string][] = [];
  for (const field of FIELDS) {
    for (const value of selection[field]) entries.push([field, value]);
  }
  return entries;
}

/** Reads a selection back from the URL, ignoring anything it does not recognise. */
export function fromSearchParams(raw: RawSearchParams): WizardSelection {
  return {
    genres: asList(raw.genres),
    decades: asList(raw.decades),
    keywords: asList(raw.keywords),
    similar: asList(raw.similar),
    countries: asList(raw.countries),
  };
}
