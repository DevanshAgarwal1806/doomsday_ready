import type { Earth, EarthKey } from "./types";

/** Only designations spoken or shown on screen. Unnamed universes are labelled by their films. */
export const earths: Earth[] = [
  {
    key: "616",
    code: "Earth-616",
    name: "The main MCU universe",
    about: "Home of the Avengers, from Iron Man through Thunderbolts*. The heroes from Doomsday's Avengers, New Avengers and Wakandans live here.",
    namedIn: "Doctor Strange in the Multiverse of Madness",
    color: { light: "#a9cdf2", dark: "#16304d", atmosphere: "#5fb4ff" },
    source: { kind: "onscreen", ref: "Doctor Strange in the Multiverse of Madness (2022)" },
  },
  {
    key: "828",
    code: "Earth-828",
    name: "The Fantastic Four's world",
    about: "A retro-futurist Earth where the Fantastic Four are the only heroes. Galactus came here, and here Doom found Franklin.",
    namedIn: "The Fantastic Four: First Steps",
    color: { light: "#f4c779", dark: "#40250a", atmosphere: "#ffb35a" },
    source: { kind: "onscreen", ref: "The Fantastic Four: First Steps (2025)" },
  },
  {
    key: "838",
    code: "Earth-838",
    name: "The Illuminati's universe",
    about: "The universe Strange visits with America Chavez. Its Illuminati included Professor X, Reed Richards and Captain Carter.",
    namedIn: "Doctor Strange in the Multiverse of Madness",
    color: { light: "#d5b3f2", dark: "#2a1742", atmosphere: "#b98cff" },
    source: { kind: "onscreen", ref: "Doctor Strange in the Multiverse of Madness (2022)" },
  },
  {
    key: "10005",
    code: "Earth-10005",
    name: "Deadpool's universe",
    about: "Wade Wilson's home. The TVA says it is dying because its anchor being, Logan, is dead.",
    namedIn: "Deadpool & Wolverine",
    color: { light: "#ece07e", dark: "#3a3208", atmosphere: "#f2e477" },
    source: { kind: "onscreen", ref: "Deadpool & Wolverine (2024)" },
  },
  {
    key: "fox",
    code: "Fox X-Men films",
    name: "The X-Men's universe",
    about: "The world of the 2000–2020 X-Men films: Professor X, Magneto, Cyclops, Mystique, Gambit's era. Several of its actors return in Doomsday.",
    namedIn: "Not given a number on screen",
    color: { light: "#e6c28a", dark: "#3a2a12", atmosphere: "#ffd08a" },
    source: { kind: "onscreen", ref: "X-Men film series (2000–2020)" },
  },
  {
    key: "raimi",
    code: "Raimi films",
    name: "Tobey Maguire's Spider-Man",
    about: "The universe of the 2002–2007 Spider-Man films. Its Peter Parker crossed into Earth-616 in No Way Home.",
    namedIn: "Not given a number on screen",
    color: { light: "#f2a08c", dark: "#3d1610", atmosphere: "#ff8a6e" },
    source: { kind: "onscreen", ref: "Spider-Man: No Way Home (2021)" },
  },
  {
    key: "webb",
    code: "Webb films",
    name: "Andrew Garfield's Spider-Man",
    about: "The universe of The Amazing Spider-Man films. Its Peter Parker also crossed into Earth-616 in No Way Home.",
    namedIn: "Not given a number on screen",
    color: { light: "#9fe0e6", dark: "#0f3236", atmosphere: "#6fe3ef" },
    source: { kind: "onscreen", ref: "Spider-Man: No Way Home (2021)" },
  },
  {
    key: "tva",
    code: "The TVA",
    name: "Outside time",
    about: "The Time Variance Authority watches over the timelines from outside them. Loki now holds the branches together from the end of time.",
    namedIn: "Loki",
    color: { light: "#e9b48a", dark: "#3d2311", atmosphere: "#ffa860" },
    source: { kind: "onscreen", ref: "Loki (2021–2023)" },
  },
];

export const earthBy = Object.fromEntries(earths.map((e) => [e.key, e])) as Record<EarthKey, Earth>;
