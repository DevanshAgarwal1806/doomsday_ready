import type { Source } from "./types";
import wikiPlots from "./wiki-plots.json";

/**
 * After release: what happens in Avengers: Doomsday.
 * Sources, in this order of preference (see ROADMAP "source policy"):
 *  - Wikipedia's plot and cast sections (CC BY-SA, credited with the exact revision), for story events.
 *  - Published recaps, ONLY where 2+ agree, for the credits scenes (Wikipedia doesn't cover them).
 *  - Disney (via named outlets) for what plays where.
 * Anything the sources disagree on is left out.
 */

export const DD = "avengers-doomsday";

const w = (wikiPlots as unknown as Record<string, { sources: { title: string; url: string; revid: number }[] }>)[DD];
export const wikiSource = w.sources[0];
/** Shown next to every story claim on this page. */
export const WIKI_REF = "Wikipedia, “Avengers: Doomsday”: plot and cast sections (CC BY-SA 4.0)";

export const recapSources = [
  { ref: "Kotaku", url: "https://kotaku.com/avengers-doomsday-post-credits-scene-infinity-vision-2001010455" },
  { ref: "Looper", url: "https://www.looper.com/2346605/avengers-doomsday-post-credits-scenes-explained-breakdown/" },
  { ref: "Inverse", url: "https://www.inverse.com/entertainment/avengers-doomsday-post-credits-scene-explained" },
  { ref: "9to5Marvel", url: "https://www.9to5marvel.com/avengers-doomsday-post-credits-scenes-explained/" },
];

export const disneyOnCredits: Source = {
  kind: "official",
  ref: "Disney, via IGN (Dec 15, 2026), as reported by ComicBook.com",
  url: "https://comicbook.com/movies/news/disney-confirms-doomsday-post-credits-scene-is-exclusive-to-infinity-vision-screenings/",
};

export const secretWars = {
  date: "December 17, 2027",
  source: { kind: "official", ref: "Disney release slate, as reported by Variety", url: "https://au.variety.com/2025/film/news/avengers-delayed-doomsday-secret-wars-december-22910/" } as Source,
};

/** Spoiler-free answers: safe to show to everyone. */
export const credits = {
  verdict: "Stay to the very end, if your screening is Infinity Vision.",
  points: [
    "The film's last scene plays before the credits, so everyone sees it.",
    "The credits include a dedication to Patrick Stewart, who died in October 2026. Doomsday is his final film.",
    "After the full credits there is one more short scene. Disney says it only plays at Infinity Vision screenings.",
  ],
};

/** The big outcomes (spoilers). Each line is in Wikipedia's plot. */
export const outcome = [
  "Doom wins. He caused the collapse of the multiverse himself, by killing Loki and ripping out his World Heart.",
  "When the last two Earths, 616 and 828, collide, Doom completes a ritual and builds a new world from what is left. He rules it as God Emperor.",
  "The Fantastic Four, physically altered by Doom, now serve at his side.",
  "Steve Rogers is Doom's prisoner. Doom blames him for the deaths of his wife and son.",
  "In the final scene, a small ship crash-lands on the new world. Inside is a variant of Tony Stark who survived an incursion.",
];

/** Who dies (spoilers): only deaths Wikipedia's plot states. */
export const fallen: { name: string; slug?: string; how: string }[] = [
  { name: "Loki", slug: "loki", how: "Found dead at the end of time, his World Heart torn out by Doom." },
  { name: "Scott Lang", slug: "scott-lang", how: "Sacrifices himself to destroy the cannon on Earth-828." },
  { name: "Hank McCoy", how: "Killed by Doom's Sentinels on Earth-10005." },
  { name: "Kurt Wagner", how: "Killed by Doom's Sentinels on Earth-10005." },
  { name: "Scott Summers", slug: "cyclops", how: "Sacrifices himself so the others can escape Earth-10005." },
  { name: "Thor", slug: "thor", how: "Killed by Doom after hesitating when he sees Doom has Tony Stark's face." },
  { name: "James Rogers", how: "Steve and Peggy's son. Doom sacrifices him to complete the ritual." },
];

/** Heroes Doom holds in his collection (spoilers): named in Wikipedia's cast section. */
export const collection = [
  "Sam Wilson", "Wanda Maximoff", "Logan", "Wade Wilson", "Hulk", "Stephen Strange", "Wong",
  "Carol Danvers", "Monica Rambeau", "Peter Parker (Tom Holland)",
];

/** Worlds lost (spoilers), in order. */
export const worldsLost = [
  { name: "A Peter Parker's world", how: "A universe protected by a version of Peter Parker, played by Tobey Maguire. Erik Lehnsherr destroys it with an antimatter bomb during a war with the X-Men's world." },
  { name: "The TVA", how: "Destroyed by Doom before the film's heroes find out what he is doing." },
  { name: "Earth-10005", how: "The X-Men's universe. Doom turns its own cannon on it." },
  { name: "Earth-616 and Earth-828", how: "The last two universes collide in the final incursion. Doom builds his new world from what is left." },
];

/** One line per character, for their character page (spoilers). Only what Wikipedia's plot says. */
export const fates: Record<string, string> = {
  "doctor-doom": "Doom's wife and son died in an accident caused by Steve and Peggy's arrival on Earth-828. He caused the multiverse's collapse by ripping out Loki's heart, and at the end he builds a new world and rules it as God Emperor.",
  "steve-rogers": "He has been living in secret on Earth-828 with Peggy and their son, James. He finds he is no longer worthy of Mjolnir. Doom captures him, blames him for his family's deaths, and sacrifices James in the ritual.",
  thor: "Odin grants him the Odinforce and he nearly defeats Doom, but he is killed after hesitating when he sees that Doom resembles Tony Stark.",
  "sam-wilson": "Captured by Doom and added to his collection, held in magical stasis.",
  "reed-richards": "He asks his estranged friend Victor von Doom for help stopping the incursions. At the end, physically altered by Doom, he serves at Doom's side.",
  "sue-storm": "With Namor, she destroys the cannon on Earth-616. At the end, physically altered by Doom, she serves at his side.",
  "johnny-storm": "At the end, physically altered by Doom, he serves at Doom's side with the rest of the Fantastic Four.",
  "ben-grimm": "At the end, physically altered by Doom, he serves at Doom's side with the rest of the Fantastic Four.",
  "scott-lang": "He sacrifices himself to destroy the cannon on Earth-828.",
  "peggy-carter": "She has been living in secret on Earth-828 with Steve and their son, James. Doom abducts her and James.",
  loki: "Thor and Steve find him dead at the end of time, where he was holding the multiverse together. Doom ripped out his World Heart.",
  cyclops: "He sends Logan and Wade to destroy another world. Later, he sacrifices himself so the others can escape Earth-10005.",
  "professor-x": "With Bob, Shang-Chi, Namor and Erik, he tries to hold the last two worlds apart. They fail when one of Doom's sorcerers cuts his link to Bob. Doomsday is Patrick Stewart's final film.",
  magneto: "He detonates the X-Men's antimatter bomb, destroying a Peter Parker's world. Later he helps try to hold the last two worlds apart.",
  "bob-sentry": "With Shang-Chi, Namor, Xavier and Erik, he tries to hold the last two worlds apart, until Doom's sorcerer cuts Xavier's link to him.",
  "shang-chi": "With Bob, Namor, Xavier and Erik, he tries to hold the last two worlds apart, and fails.",
};
