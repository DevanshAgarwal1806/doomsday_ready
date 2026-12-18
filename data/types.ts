/**
 * Source policy (see ROADMAP.md): every FACT on the site must carry one of
 *  - onscreen: shown or said in a released film, series, official trailer or clip
 *  - official: Marvel / Disney text (marvel.com, Disney+, press release, official socials)
 *  - quote:    on-record words of cast/crew, attributed by name, linked to the original
 * Images are exempt (fan art allowed). `scripts/check-sources.ts` fails the build
 * if any sourced record is missing its source.
 */
export type SourceKind = "onscreen" | "official" | "quote";

export interface Source {
  kind: SourceKind;
  /** Human label, e.g. "Avengers: Endgame (2019)" or "Marvel.com — Avengers: Doomsday synopsis" */
  ref: string;
  url?: string;
}

export type Franchise = "mcu" | "fox-xmen" | "sony-spiderman" | "netflix";
export type Kind = "film" | "series" | "special" | "re-release";

export type EarthKey =
  | "616"
  | "828"
  | "838"
  | "10005"
  | "raimi"
  | "webb"
  | "tva";

export interface Title {
  slug: string;
  title: string;
  year: number;
  /** ISO date of first release (US), when known */
  released?: string;
  kind: Kind;
  franchise: Franchise;
  phase?: number;
  earth: EarthKey;
  /** Position in the in-universe story order (lower = earlier) */
  story: number;
  /** How much it matters going into Doomsday: 3 = essential, 1 = background */
  relevance: 1 | 2 | 3;
  tmdb: { type: "movie" | "tv"; query: string; year?: number; id?: number };
  /** Optional note shown under the title, e.g. "Seasons 1–2" */
  note?: string;
}

export interface Plot {
  short: string;
  full: string[];
  source: Source;
}

export interface PostCredit {
  title: string; // title slug
  type: "mid" | "post";
  shown: string;
  paidOff?: string; // slug of the title where the payoff is shown on screen
  source: Source;
}

export interface Earth {
  key: EarthKey;
  code: string;
  name: string;
  about: string;
  namedIn: string;
  color: { light: string; dark: string; atmosphere: string };
  /** One or two paragraphs, on-screen events only. */
  story?: string[];
  /** The latest title the story paragraphs spoil (for the spoiler shield). */
  storySpoils?: string;
  /** What happens to this universe in Avengers: Doomsday (spoiler, from Wikipedia's plot). */
  afterDoomsday?: string;
  source: Source;
}

export interface DoomCase {
  no: string;
  date: string;
  title: string;
  where: string;
  shown: string;
  titleSlug?: string;
  image?: string;
  source: Source;
}

export interface Fact {
  label: string;
  value: string;
  source: Source;
}

export interface Quote {
  text: string;
  speaker: string;
  role: string;
  outlet: string;
  date: string;
  source: Source;
}

export interface Character {
  slug: string;
  name: string;
  alias?: string;
  actor?: string;
  earth: EarthKey;
  inDoomsday: boolean;
  firstSeen: string; // title slug
  lastSeen: string; // title slug
  backstory: string[];
  powers: string[];
  links: string[]; // other character slugs shown together on screen
  tmdbPerson?: string;
  source: Source;
}
