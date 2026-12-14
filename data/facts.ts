import type { Fact, Source } from "./types";

/** Official Disney movie page — every fact in this file was read from it (Dec 14, 2026). */
export const DISNEY_PAGE: Source = {
  kind: "official",
  ref: "Disney — Avengers: Doomsday official page",
  url: "https://movies.disney.com/avengers-doomsday",
};

export const synopsis = {
  excerpt:
    "In “Avengers: Doomsday,” beloved heroes from three distinct universes will be set on a deadly collision course, facing an existential threat unlike anything they’ve ever encountered.",
  source: DISNEY_PAGE,
};

export const facts: Fact[] = [
  { label: "Release", value: "December 18, 2026, only in theaters", source: DISNEY_PAGE },
  { label: "Rated", value: "PG-13", source: DISNEY_PAGE },
  { label: "Directed by", value: "Anthony Russo & Joe Russo", source: DISNEY_PAGE },
  { label: "Written by", value: "Stephen McFeely & Michael Waldron", source: DISNEY_PAGE },
  { label: "Produced by", value: "Kevin Feige, Louis D’Esposito, Jonathan Schwartz", source: DISNEY_PAGE },
  { label: "Genre", value: "Action-adventure, science fiction, superhero", source: DISNEY_PAGE },
];

/** Official cast, in the order Disney lists it. Character names only where Disney's page pairs them. */
export const cast: { actor: string; character?: string; character2?: string }[] = [
  { actor: "Robert Downey Jr.", character: "Victor von Doom", character2: "Doctor Doom" },
  { actor: "Chris Evans", character: "Steve Rogers", character2: "Captain America" },
  { actor: "Chris Hemsworth", character: "Thor" },
  { actor: "Pedro Pascal", character: "Reed Richards", character2: "Mister Fantastic" },
  { actor: "Paul Rudd", character: "Scott Lang", character2: "Ant-Man" },
  { actor: "Anthony Mackie", character: "Sam Wilson", character2: "Captain America" },
  { actor: "Florence Pugh", character: "Yelena" },
  { actor: "Vanessa Kirby", character: "Sue Storm", character2: "Invisible Woman" },
  { actor: "Ebon Moss-Bachrach", character: "Ben Grimm", character2: "The Thing" },
  { actor: "Wyatt Russell", character: "John Walker", character2: "U.S. Agent" },
  { actor: "Channing Tatum", character: "Gambit" },
  { actor: "Simu Liu", character: "Shaun", character2: "Shang-Chi" },
  { actor: "Hayley Atwell", character: "Peggy Carter" },
  { actor: "Tom Hiddleston" },
  { actor: "James Marsden", character: "Cyclops" },
  { actor: "Joseph Quinn", character: "Johnny Storm", character2: "Human Torch" },
  { actor: "Sebastian Stan", character: "Bucky Barnes", character2: "Winter Soldier" },
  { actor: "David Harbour", character: "Alexei", character2: "Red Guardian" },
  { actor: "Letitia Wright" },
  { actor: "Lewis Pullman" },
  { actor: "Kelsey Grammer" },
  { actor: "Kathryn Newton", character: "Cassie Lang" },
  { actor: "Danny Ramirez", character: "Joaquin Torres", character2: "Falcon" },
  { actor: "Winston Duke", character: "M’Baku" },
  { actor: "Alan Cumming" },
  { actor: "Hannah John-Kamen", character: "Ava", character2: "Ghost" },
  { actor: "Rebecca Romijn", character: "Mystique" },
  { actor: "Tenoch Huerta Mejía" },
  { actor: "Mabel Cadena" },
  { actor: "Alex Livanalli" },
  { actor: "Ian McKellen" },
  { actor: "Patrick Stewart" },
];

/** Official trailers & clips (Disney video pages). */
export const videos = [
  { title: "Final Trailer", length: "3:15", url: "https://video.disney.com/watch/avengers-doomsday-final-trailer-in-theaters-december-18-660f643edd5a3deb74251fcd" },
  { title: "Official Trailer", length: "2:25", url: "https://video.disney.com/watch/avengers-doomsday-official-trailer-in-theaters-december-18-6570e5fd34d02c78224df0db" },
  { title: "The Return", length: "1:30", url: "https://video.disney.com/watch/avengers-doomsday-the-return-in-theaters-december-18-66090f5e058744866a150a15" },
  { title: "Special Look", length: "2:09", url: "https://video.disney.com/watch/avengers-doomsday-special-look-in-theaters-december-18-6590e687598031d27d85088d" },
  { title: "Official Clip: “Thor & Steve”", length: "0:47", url: "https://video.disney.com/watch/avengers-doomsday-official-clip-thor-and-steve-662121f4397f1deb74851fcd" },
  { title: "Official Clip: “We’ve Got Trust Issues”", length: "0:48", url: "https://video.disney.com/watch/avengers-doomsday-official-clip-we-ve-got-trust-issues-6623d2b242bc548631e50a15" },
  { title: "Now In Production", length: "1:42", url: "https://video.disney.com/watch/now-in-production-63145c1bb7e48deaccd51fcc" },
] as const;

export const ticketsUrl = "https://fandango.com/avengersdoomsday";
