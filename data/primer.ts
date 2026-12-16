/** Chapter list for "The story so far" (/new-here). Shared by the page and the home page teaser. */
export const primerChapters = [
  { id: "heroes", when: "2008–2011", title: "Heroes, one at a time", poster: "iron-man" },
  { id: "assemble", when: "2012", title: "The Avengers assemble", poster: "the-avengers" },
  { id: "stones", when: "2011–2018", title: "Six stones, one villain", poster: "guardians-of-the-galaxy" },
  { id: "split", when: "2016", title: "The team breaks up", poster: "captain-america-civil-war" },
  { id: "snap", when: "2018", title: "The Snap", poster: "avengers-infinity-war" },
  { id: "endgame", when: "2023 (in the story)", title: "Undoing it, and the cost", poster: "avengers-endgame" },
  { id: "branches", when: "2021–2023", title: "Time breaks open", poster: "loki" },
  { id: "multiverse", when: "2021–2022", title: "Other universes come calling", poster: "spider-man-no-way-home" },
  { id: "teams", when: "2021–2025", title: "New faces, new teams", poster: "thunderbolts" },
  { id: "worlds", when: "2024–2025", title: "Two more worlds", poster: "the-fantastic-four-first-steps" },
  { id: "doom", when: "2025–2026", title: "Enter Doom", poster: "avengers-endgame-encore" },
] as const;

/** The last chapter, the film itself. */
export const primerFinale = { title: "Avengers: Doomsday", when: "December 18, 2026" };

export const chapterMeta = (id: (typeof primerChapters)[number]["id"]) => {
  const c = primerChapters.find((x) => x.id === id)!;
  return { id: c.id, when: c.when, title: c.title };
};
