import { titles } from "./titles";
import type { Source } from "./types";

export type ListKey = "official" | "recommended" | "deep" | "all";

export interface WatchList {
  key: ListKey;
  name: string;
  tagline: string;
  blurb: string;
  slugs: string[];
  source?: Source;
}

/** Disney+'s official pre-Doomsday watch list. */
export const official15 = [
  "x-men",
  "x2",
  "captain-america-the-first-avenger",
  "the-avengers",
  "avengers-infinity-war",
  "avengers-endgame",
  "loki",
  "shang-chi",
  "spider-man-no-way-home",
  "doctor-strange-multiverse-of-madness",
  "black-panther-wakanda-forever",
  "deadpool-and-wolverine",
  "captain-america-brave-new-world",
  "thunderbolts",
  "the-fantastic-four-first-steps",
];

/**
 * Our additions. Every "why" is an on-screen fact, never a prediction.
 */
export const recommendedExtras: { slug: string; why: string }[] = [
  { slug: "avengers-endgame-encore", why: "Its new scenes show Doom taking Bruce Banner, the TVA watching two Earths fire on each other, and Loki at Peggy's door." },
  { slug: "visionquest", why: "The finale's post-credits scene shows Doom lifting the rubble off Wanda Maximoff." },
  { slug: "spider-man-brand-new-day", why: "The December re-release adds Strange warning Wong that someone is taking the people who could stop the incursions." },
  { slug: "wandavision", why: "Wanda becomes the Scarlet Witch. Doom calls her by that name in VisionQuest." },
  { slug: "captain-america-the-winter-soldier", why: "Bucky Barnes's story begins here. Sebastian Stan is in Doomsday's cast." },
  { slug: "the-falcon-and-the-winter-soldier", why: "Sam Wilson takes up the shield and becomes Captain America; John Walker and Joaquin Torres are introduced." },
  { slug: "captain-america-civil-war", why: "The Avengers split, and T'Challa and Peter Parker join the MCU." },
  { slug: "black-widow", why: "Introduces Yelena and Red Guardian, both Thunderbolts and both in Doomsday's cast." },
  { slug: "thor-ragnarok", why: "Thor and Hulk on Sakaar, and the destruction of Asgard. Thor is in Doomsday's cast." },
  { slug: "ant-man-and-the-wasp-quantumania", why: "Scott and Cassie Lang's latest outing. Both are in Doomsday's cast." },
  { slug: "the-marvels", why: "Carol Danvers's latest film. Strange names Danvers among those being taken." },
  { slug: "x-men-days-of-future-past", why: "The X-Men films' timeline is rewritten. Cyclops, Mystique, Magneto and Professor X's actors return in Doomsday." },
  { slug: "x-men-the-last-stand", why: "Completes the original X-Men trilogy that the official list starts." },
  { slug: "logan", why: "The death of the Logan who anchors Earth-10005 in Deadpool & Wolverine." },
];

const filmsAndKeySeries = titles
  .filter((t) => t.kind === "film" || t.kind === "re-release" || t.relevance >= 2)
  .map((t) => t.slug);

const uniq = (a: string[]) => [...new Set(a)];

export const lists: WatchList[] = [
  {
    key: "official",
    name: "The Official 15",
    tagline: "Marvel's own list",
    blurb: "The fifteen titles Disney+ lists to get ready for Avengers: Doomsday.",
    slugs: official15,
    source: {
      kind: "official",
      ref: "Disney+ collection “Countdown to Avengers: Doomsday” (Aug 2026), as listed by Kotaku",
      url: "https://kotaku.com/avengers-doomsday-disney-plus-marvel-what-to-watch-homework-2000725003",
    },
  },
  {
    key: "recommended",
    name: "Doomsday-Ready",
    tagline: "Official 15 + Doom's trail",
    blurb: "The official list, plus every release where Doom has appeared and the key backstory for Doomsday's cast.",
    slugs: uniq([...official15, ...recommendedExtras.map((r) => r.slug)]),
  },
  {
    key: "deep",
    name: "Deep Dive",
    tagline: "Every film + the big series",
    blurb: "Every Marvel Studios, X-Men and Spider-Man film, plus the series that matter most.",
    slugs: uniq([...official15, ...recommendedExtras.map((r) => r.slug), ...filmsAndKeySeries]),
  },
  {
    key: "all",
    name: "Everything",
    tagline: `All ${titles.length} titles`,
    blurb: "The full library: every film, series and special in this guide.",
    slugs: titles.map((t) => t.slug),
  },
];

export const whyFor = Object.fromEntries(recommendedExtras.map((r) => [r.slug, r.why])) as Record<string, string>;
