import type { TheoryCat } from "./theories";

/**
 * Where everyone ends up in Avengers: Doomsday.
 * Source: Wikipedia's plot and cast sections, unless `src` says TIME (James Grebey's
 * "A Complete Accounting of Everyone Who Dies", Dec 18, 2026), which covers people Wikipedia doesn't.
 * `debated` points at the theory tab that argues with the status.
 */
export type Status = "dead" | "captured" | "changed" | "unclear" | "ruler" | "arrived";
export type Fate = { name: string; actor: string; status: Status; line: string; slug?: string; src?: "TIME"; debated?: TheoryCat };

export const statusLabel: Record<Status, string> = {
  dead: "Dead",
  captured: "Captured",
  changed: "Changed",
  unclear: "Unclear",
  ruler: "God Emperor",
  arrived: "Just arrived",
};

export const TIME_URL = "https://time.com/article/2026/12/18/everyone-who-dies-in-avengers-doomsday/";

export const rollcall: Fate[] = [
  { name: "Victor von Doom", actor: "Robert Downey Jr.", status: "ruler", line: "Wins. Builds a new world from the last two Earths and rules it as God Emperor.", slug: "doctor-doom" },
  { name: "Tony Stark (a variant)", actor: "Robert Downey Jr.", status: "arrived", line: "Crash-lands on the new world in a Stark Solutions pod, the survivor of an incursion.", debated: "stark" },

  { name: "Thor", actor: "Chris Hemsworth", status: "dead", line: "Granted the Odinforce, he nearly beats Doom, then hesitates at Tony’s face and is killed.", slug: "thor", debated: "deaths" },
  { name: "Loki", actor: "Tom Hiddleston", status: "dead", line: "Found dead at the end of time. Doom tore out his World Heart to start the collapse.", slug: "loki" },
  { name: "Scott Lang", actor: "Paul Rudd", status: "dead", line: "Sacrifices himself to destroy the cannon on Earth-828.", slug: "scott-lang", debated: "antman" },
  { name: "Scott Summers", actor: "James Marsden", status: "dead", line: "Sacrifices himself so the others can escape Earth-10005.", slug: "cyclops" },
  { name: "Hank McCoy", actor: "Kelsey Grammer", status: "dead", line: "Killed by Doom’s Sentinels on Earth-10005." },
  { name: "Kurt Wagner", actor: "Alan Cumming", status: "dead", line: "Killed by Doom’s Sentinels on Earth-10005." },
  { name: "Mystique", actor: "Rebecca Romijn", status: "dead", line: "Dies during the fall of Earth-10005.", slug: "mystique", src: "TIME" },
  { name: "James Rogers", actor: "Wesley Holloway", status: "dead", line: "Steve and Peggy’s son. Doom sacrifices him to complete the ritual.", debated: "deaths" },
  { name: "Peter Parker (Tobey Maguire)", actor: "Tobey Maguire", status: "dead", line: "Last seen falling as his world is destroyed by the X-Men’s bomb.", src: "TIME", debated: "maguire" },

  { name: "Steve Rogers", actor: "Chris Evans", status: "captured", line: "No longer worthy of Mjolnir. Doom’s prisoner, last seen in Battleworld’s gladiator pits.", slug: "steve-rogers", src: "TIME" },
  { name: "Peggy Carter", actor: "Hayley Atwell", status: "captured", line: "Abducted by Doom with her son.", slug: "peggy-carter" },
  { name: "Sam Wilson", actor: "Anthony Mackie", status: "captured", line: "Held in magical stasis in Doom’s collection.", slug: "sam-wilson" },
  { name: "Wanda Maximoff", actor: "Elizabeth Olsen", status: "captured", line: "Part of Doom’s collection.", debated: "secretwars" },
  { name: "Logan", actor: "Hugh Jackman", status: "captured", line: "Seems to die in the opening blast, but Doom saved him for his collection." },
  { name: "Wade Wilson", actor: "Ryan Reynolds", status: "captured", line: "Seems to die in the opening blast, but Doom saved him for his collection." },
  { name: "Bruce Banner", actor: "Mark Ruffalo", status: "captured", line: "Seen among Doom’s collection." },
  { name: "Stephen Strange", actor: "Benedict Cumberbatch", status: "captured", line: "Seen among Doom’s collection." },
  { name: "Wong", actor: "Benedict Wong", status: "captured", line: "Seen among Doom’s collection." },
  { name: "Carol Danvers", actor: "Brie Larson", status: "captured", line: "Seen among Doom’s collection." },
  { name: "Monica Rambeau", actor: "Teyonah Parris", status: "captured", line: "Seen among Doom’s collection." },
  { name: "Peter Parker (Tom Holland)", actor: "Tom Holland", status: "captured", line: "Seen among Doom’s collection." },
  { name: "Bucky Barnes", actor: "Sebastian Stan", status: "captured", line: "Captured in the assault on Doom’s fortress.", slug: "bucky-barnes", src: "TIME" },
  { name: "Shuri", actor: "Letitia Wright", status: "captured", line: "Captured in the assault on Doom’s fortress.", slug: "shuri", src: "TIME" },
  { name: "Alexei Shostakov", actor: "David Harbour", status: "captured", line: "Captured in the assault on Doom’s fortress.", slug: "red-guardian", src: "TIME" },
  { name: "Ava Starr", actor: "Hannah John-Kamen", status: "captured", line: "Captured in the assault on Doom’s fortress.", slug: "ghost", src: "TIME" },
  { name: "Joaquin Torres", actor: "Danny Ramirez", status: "captured", line: "Captured in the assault on Doom’s fortress.", slug: "joaquin-torres", src: "TIME" },

  { name: "Reed Richards", actor: "Pedro Pascal", status: "changed", line: "Physically altered by Doom. Serves at his side.", slug: "reed-richards", debated: "secretwars" },
  { name: "Sue Storm", actor: "Vanessa Kirby", status: "changed", line: "Destroys the 616 cannon with Namor. Ends altered, at Doom’s side.", slug: "sue-storm", debated: "secretwars" },
  { name: "Johnny Storm", actor: "Joseph Quinn", status: "changed", line: "Physically altered by Doom. Serves at his side.", slug: "johnny-storm" },
  { name: "Ben Grimm", actor: "Ebon Moss-Bachrach", status: "changed", line: "Physically altered by Doom. Serves at his side.", slug: "ben-grimm" },

  { name: "Charles Xavier", actor: "Patrick Stewart", status: "unclear", line: "Tries to hold the last two worlds apart until a witch cuts his link to Bob. Patrick Stewart’s final film.", slug: "professor-x", debated: "deaths" },
  { name: "Erik Lehnsherr", actor: "Ian McKellen", status: "unclear", line: "Detonates the bomb on Peter Parker’s world. Later helps hold the last worlds apart.", slug: "magneto" },
  { name: "Bob Reynolds", actor: "Lewis Pullman", status: "unclear", line: "Holds the last two worlds apart until his link to Xavier is cut.", slug: "bob-sentry" },
  { name: "Shang-Chi", actor: "Simu Liu", status: "unclear", line: "Helps hold the last two worlds apart, and fails.", slug: "shang-chi" },
  { name: "Namor", actor: "Tenoch Huerta Mejía", status: "unclear", line: "Destroys the 616 cannon with Sue, then helps hold the worlds apart." },
  { name: "Yelena Belova", actor: "Florence Pugh", status: "unclear", line: "Not accounted for at the end. TIME assumes the worst.", slug: "yelena-belova", src: "TIME" },
  { name: "Remy LeBeau", actor: "Channing Tatum", status: "unclear", line: "Not accounted for at the end. TIME assumes the worst.", slug: "gambit", src: "TIME" },
];
