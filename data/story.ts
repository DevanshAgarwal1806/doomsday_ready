import type { Source } from "./types";

/** "How we got here": on-screen events only, in story order. */
export type Beat = { when: string; title: string; text: string; slug: string; earth: string; source: Source };
const os = (ref: string): Source => ({ kind: "onscreen", ref });

export const beats: Beat[] = [
  {
    when: "1940s",
    title: "A super-soldier goes into the ice",
    text: "Steve Rogers takes the super-soldier serum, becomes Captain America, and brings down the Red Skull's plane in the Arctic. He wakes up seventy years later.",
    slug: "captain-america-the-first-avenger",
    earth: "616",
    source: os("Captain America: The First Avenger (2011)"),
  },
  {
    when: "2012",
    title: "The Avengers assemble",
    text: "Nick Fury brings Iron Man, Captain America, Thor, Hulk, Black Widow and Hawkeye together to stop Loki and an alien army pouring through a portal over New York.",
    slug: "the-avengers",
    earth: "616",
    source: os("The Avengers (2012)"),
  },
  {
    when: "2018",
    title: "The Snap",
    text: "Thanos gathers all six Infinity Stones and snaps his fingers. Half of all living things turn to dust.",
    slug: "avengers-infinity-war",
    earth: "616",
    source: os("Avengers: Infinity War (2018)"),
  },
  {
    when: "2023",
    title: "The time heist",
    text: "Five years later, the Avengers travel back in time to collect the stones and undo the Snap. Tony Stark gives his life to stop Thanos. Steve returns the stones to their places in time, stays in the past with Peggy, and hands his shield to Sam Wilson.",
    slug: "avengers-endgame",
    earth: "616",
    source: os("Avengers: Endgame (2019)"),
  },
  {
    when: "End of time",
    title: "The timeline branches",
    text: "At the Citadel at the End of Time, Sylvie kills He Who Remains, and the Sacred Timeline splinters into countless branches. Loki later takes the throne at the end of time to hold the branching timelines together.",
    slug: "loki",
    earth: "tva",
    source: os("Loki, seasons 1–2 (2021–2023)"),
  },
  {
    when: "2024",
    title: "Visitors from other universes",
    text: "A spell Doctor Strange casts for Peter Parker goes wrong and pulls in people from other universes, including two other Spider-Men.",
    slug: "spider-man-no-way-home",
    earth: "616",
    source: os("Spider-Man: No Way Home (2021)"),
  },
  {
    when: "2024",
    title: "Incursions",
    text: "Strange travels to Earth-838 and beyond. He sees a universe that has been destroyed by an incursion: a collision between two universes.",
    slug: "doctor-strange-multiverse-of-madness",
    earth: "838",
    source: os("Doctor Strange in the Multiverse of Madness (2022)"),
  },
  {
    when: "2024",
    title: "A universe without its anchor",
    text: "The TVA tells Deadpool that his universe, Earth-10005, is dying because its anchor being, Logan, is gone.",
    slug: "deadpool-and-wolverine",
    earth: "10005",
    source: os("Deadpool & Wolverine (2024)"),
  },
  {
    when: "Earth-828",
    title: "The First Family",
    text: "On Earth-828, the Fantastic Four protect their world and their newborn son, Franklin, from Galactus. Four years later, a masked figure in green sits by Franklin's side.",
    slug: "the-fantastic-four-first-steps",
    earth: "828",
    source: os("The Fantastic Four: First Steps (2025)"),
  },
];
