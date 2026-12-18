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
    story: [
      "The universe of the main Marvel Studios films and series, starting with Iron Man (2008). Here the Avengers formed, Thanos wiped out half of all life with the Infinity Stones, and five years later the Avengers brought everyone back. Tony Stark died stopping Thanos for good. Steve Rogers went back in time to return the Stones, stayed to live his life with Peggy Carter, and passed his shield to Sam Wilson.",
      "Since then it has been visited from other universes again and again. A spell gone wrong in No Way Home pulled in people from the Raimi and Webb universes, Doctor Strange and America Chavez crossed into Earth-838, and at the end of Thunderbolts* a ship from another dimension arrives. The Avengers, New Avengers and Wakandans named in Doomsday's official synopsis are from here."
    ],
    storySpoils: "thunderbolts",
    afterDoomsday: "In Avengers: Doomsday, Earth-616 is one of the last two universes left. It collides with Earth-828 in the final incursion, and Doom builds his new world from what is left of both.",
    source: { kind: "onscreen", ref: "Doctor Strange in the Multiverse of Madness (2022)" },
  },
  {
    key: "828",
    code: "Earth-828",
    name: "The Fantastic Four's world",
    about: "A retro-futurist Earth where the Fantastic Four are the only heroes. Galactus came here, and here Doom found Franklin.",
    namedIn: "The Fantastic Four: First Steps",
    color: { light: "#f4c779", dark: "#40250a", atmosphere: "#ffb35a" },
    story: [
      "A retro-futurist Earth where the Fantastic Four are the world's only superheroes. Reed Richards, Sue Storm, Johnny Storm and Ben Grimm gained their powers from cosmic rays on a space flight, and became celebrities.",
      "When the Silver Surfer announced that Galactus would devour the planet, Galactus offered to spare it in exchange for Sue and Reed's newborn son, Franklin. The family refused, and after a costly fight Galactus was driven away. In the mid-credits scene, a cloaked figure holding a metal mask sits with young Franklin."
    ],
    storySpoils: "the-fantastic-four-first-steps",
    afterDoomsday: "In Avengers: Doomsday, Doom’s home universe is one of the last two left. It collides with Earth-616 in the final incursion, and Doom builds his new world from what is left of both.",
    source: { kind: "onscreen", ref: "The Fantastic Four: First Steps (2025)" },
  },
  {
    key: "838",
    code: "Earth-838",
    name: "The Illuminati's universe",
    about: "The universe Strange visits with America Chavez. Its Illuminati included Professor X, Reed Richards and Captain Carter.",
    namedIn: "Doctor Strange in the Multiverse of Madness",
    color: { light: "#d5b3f2", dark: "#2a1742", atmosphere: "#b98cff" },
    story: [
      "The universe Doctor Strange and America Chavez fall into in Multiverse of Madness. Its own Strange was already dead: its council of heroes, the Illuminati, had executed him after his use of the Darkhold caused an incursion that destroyed another universe.",
      "Its Illuminati were Mordo, Captain Carter, Maria Rambeau as Captain Marvel, Black Bolt, Reed Richards and Professor X. Wanda Maximoff, possessing her counterpart from this world, killed all of them except Mordo. This universe's Wanda lives with her sons, Billy and Tommy."
    ],
    storySpoils: "doctor-strange-multiverse-of-madness",
    source: { kind: "onscreen", ref: "Doctor Strange in the Multiverse of Madness (2022)" },
  },
  {
    key: "10005",
    code: "Earth-10005",
    name: "The X-Men films' universe",
    about: "The world of the Fox X-Men films, from X-Men (2000) to Logan, and Deadpool's home. Deadpool & Wolverine names it Earth-10005: the TVA says it is dying because its anchor being, Logan, is dead, and Deadpool digs up that Logan's grave. Several of its actors are in Doomsday's official cast.",
    namedIn: "Deadpool & Wolverine",
    color: { light: "#ece07e", dark: "#3a3208", atmosphere: "#f2e477" },
    story: [
      "Its past includes the X-Men films: Charles Xavier's school for mutants, Magneto's fight for mutantkind, and Wolverine. In Days of Future Past, Wolverine's mind was sent back to 1973 to stop a war that had nearly wiped out mutants, and history changed. In Logan, set in 2029, Logan died protecting Laura, a young mutant made from his DNA.",
      "In Deadpool & Wolverine, the TVA's Mr. Paradox planned to speed up this universe's end. Deadpool recruited a Wolverine from another universe, and together they stopped Paradox and saved it. That Wolverine stayed, as part of Deadpool's life here."
    ],
    storySpoils: "deadpool-and-wolverine",
    afterDoomsday: "In Avengers: Doomsday, the X-Men’s universe is destroyed: Doom turns its own cannon on it.",
    source: { kind: "onscreen", ref: "Deadpool & Wolverine (2024)" },
  },
  {
    key: "raimi",
    code: "Raimi films",
    name: "Tobey Maguire's Spider-Man",
    about: "The universe of the 2002–2007 Spider-Man films. Its Peter Parker crossed into Earth-616 in No Way Home.",
    namedIn: "Not given a number on screen",
    color: { light: "#f2a08c", dark: "#3d1610", atmosphere: "#ff8a6e" },
    story: [
      "Tobey Maguire's Peter Parker gained his powers from a genetically engineered spider and learned, after Uncle Ben's death, that with great power comes great responsibility. He fought the Green Goblin, Doctor Octopus, Sandman and Venom, and ended up back with Mary Jane Watson.",
      "In No Way Home, a spell gone wrong pulled him into Earth-616 along with Norman Osborn, Otto Octavius and Flint Marko. He helped the other Peters cure their villains, and every visitor was sent home."
    ],
    storySpoils: "spider-man-no-way-home",
    source: { kind: "onscreen", ref: "Spider-Man: No Way Home (2021)" },
  },
  {
    key: "webb",
    code: "Webb films",
    name: "Andrew Garfield's Spider-Man",
    about: "The universe of The Amazing Spider-Man films. Its Peter Parker also crossed into Earth-616 in No Way Home.",
    namedIn: "Not given a number on screen",
    color: { light: "#9fe0e6", dark: "#0f3236", atmosphere: "#6fe3ef" },
    story: [
      "Andrew Garfield's Peter Parker searched for the truth about his parents and fought the Lizard, Electro and the Green Goblin. In The Amazing Spider-Man 2 he failed to save Gwen Stacy, who died in a fall.",
      "Pulled into Earth-616 in No Way Home along with Curt Connors and Max Dillon, he fought beside the other Peters and caught MJ in a fall like the one that killed Gwen. Then he was sent home."
    ],
    storySpoils: "spider-man-no-way-home",
    source: { kind: "onscreen", ref: "Spider-Man: No Way Home (2021)" },
  },
  {
    key: "tva",
    code: "The TVA",
    name: "Outside time",
    about: "The Time Variance Authority watches over the timelines from outside them, and sends what it prunes to the Void at the end of time. Loki now holds the branches together from the end of time.",
    namedIn: "Loki",
    color: { light: "#e9b48a", dark: "#3d2311", atmosphere: "#ffa860" },
    story: [
      "The Time Variance Authority works from outside time, keeping a single Sacred Timeline by arresting variants and pruning branches into the Void. In Loki, Loki and Sylvie found the man behind it at the end of time, He Who Remains. Sylvie killed him, and the timeline split into countless branches.",
      "When the TVA's Temporal Loom could not hold all those branches, Loki took the throne at the end of time and held them together himself, as a living tree of timelines. In Deadpool & Wolverine, the TVA picks up Wade Wilson."
    ],
    storySpoils: "loki",
    afterDoomsday: "In Avengers: Doomsday, Doom has destroyed the TVA, and Loki is found dead at the end of time.",
    source: { kind: "onscreen", ref: "Loki (2021–2023)" },
  },
];

export const earthBy = Object.fromEntries(earths.map((e) => [e.key, e])) as Record<EarthKey, Earth>;
