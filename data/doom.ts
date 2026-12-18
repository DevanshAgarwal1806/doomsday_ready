import type { DoomCase, Source } from "./types";

/**
 * Doom's Trail — ONLY what is shown or said on screen.
 * For 2026 releases, details are cross-checked across at least two published scene descriptions;
 * anything the descriptions disagree on is left out (see ROADMAP "verification notes").
 */
const os = (ref: string, url?: string): Source => ({ kind: "onscreen", ref, url });

export const doomCases: DoomCase[] = [
  {
    no: "01",
    date: "2025-05-02",
    title: "A ship from another dimension",
    where: "Thunderbolts* — post-credits",
    titleSlug: "thunderbolts",
    shown:
      "Fourteen months later, the newly branded New Avengers squabble in their tower. An alert shows a spacecraft entering Earth's atmosphere from another dimension. It carries the Fantastic Four's emblem. Doom is not shown, but this is the first time the 828 universe reaches ours.",
    source: os("Thunderbolts* (2025), post-credits scene"),
  },
  {
    no: "02",
    date: "2025-07-25",
    title: "The mask beside the crib",
    where: "The Fantastic Four: First Steps — mid-credits",
    titleSlug: "the-fantastic-four-first-steps",
    shown:
      "On Earth-828, Sue Storm reads to her young son Franklin. She steps away for another book. When she turns back, a cloaked figure in green sits with Franklin, holding a metal mask. His face is never shown.",
    source: os("The Fantastic Four: First Steps (2025), mid-credits scene"),
  },
  {
    no: "03",
    date: "2026-09-25",
    title: "A knock at Peggy's door",
    where: "Avengers: Endgame Encore — new scene, before the credits",
    titleSlug: "avengers-endgame-encore",
    shown:
      "The scene picks up after Steve and Peggy's dance. Someone knocks; Peggy answers, and Loki is standing at the door. Steve steps into view. Loki says he can help them: “Both of you.”",
    source: os("Avengers: Endgame Encore (2026), new footage"),
  },
  {
    no: "04",
    date: "2026-09-25",
    title: "Doom comes for Banner",
    where: "Avengers: Endgame Encore — during the credits",
    titleSlug: "avengers-endgame-encore",
    shown:
      "Bruce Banner is shut away in a sealed room, working alone. The picture glitches. Doctor Doom walks in and says he has come to collect him. Green magic fills the room. The fight that follows is not shown.",
    source: os("Avengers: Endgame Encore (2026), credits scene"),
  },
  {
    no: "05",
    date: "2026-09-25",
    title: "Two Earths open fire",
    where: "Avengers: Endgame Encore — credits scene at the TVA",
    titleSlug: "avengers-endgame-encore",
    shown:
      "At the TVA, Mobius and O.B. watch two Earths drift toward each other. The two worlds start firing on each other, and more alarms go off. O.B. says: “The multiverse is collapsing.”",
    source: os("Avengers: Endgame Encore (2026), credits scene"),
  },
  {
    no: "06",
    date: "2026-09-25",
    title: "The forge",
    where: "Avengers: Endgame Encore — final tag",
    titleSlug: "avengers-endgame-encore",
    shown:
      "The clanging of hammer on metal that closed Endgame's credits plays again. This time it cuts to images of Doom at a forge, ending on Doom in his finished mask.",
    source: os("Avengers: Endgame Encore (2026), end tag"),
  },
  {
    no: "07",
    date: "2026-11",
    title: "“Scarlet Witch, awaken.”",
    where: "VisionQuest — finale, post-credits",
    titleSlug: "visionquest",
    shown:
      "In the ruins of Wundagore, where Wanda Maximoff was buried at the end of Multiverse of Madness, a hooded figure lifts the rubble away with green magic. Doom speaks: “Scarlet Witch, awaken. Your power will be mine.”",
    source: os("VisionQuest (2026), finale post-credits scene"),
  },
  {
    no: "08",
    date: "2026-12-04",
    title: "Even the Sanctum isn't safe",
    where: "Spider-Man: Brand New Day — December re-release, post-credits",
    titleSlug: "spider-man-brand-new-day",
    shown:
      "Wong searches the Sanctum Sanctorum. Doctor Strange breaks through a mirror to reach him and says the multiverse is collapsing, and it wasn't his doing. Whoever is causing the incursions, he says, is taking the people who could stop them: Banner, Danvers, and now him. A portal opens, and green energy surges at them both. The scene cuts out.",
    source: os("Spider-Man: Brand New Day (2026 re-release), post-credits scene"),
  },
  {
    no: "09",
    date: "2026-12-18",
    title: "God Emperor",
    where: "Avengers: Doomsday",
    titleSlug: "avengers-doomsday",
    shown:
      "Doom is revealed as the cause of the collapse: he killed Loki and tore out his World Heart, blaming Steve and Peggy for the accident that killed his wife and son. He kills Thor, takes Steve prisoner and, as Earth-616 and Earth-828 collide, sacrifices Steve and Peggy’s son, James, to complete his ritual. From the wreckage he builds a new world and rules it as God Emperor, with the altered Fantastic Four at his side.",
    source: os("Avengers: Doomsday (2026), per Wikipedia’s plot summary"),
  },
];

/** Comics primer: published Marvel comics are an official source. */
export const doomPrimer = {
  firstAppearance: "Fantastic Four #5 (July 1962)",
  creators: "Stan Lee & Jack Kirby",
  nation: "Latveria",
  source: { kind: "official", ref: "Marvel.com — Doctor Doom character profile", url: "https://www.marvel.com/characters/doctor-doom-victor-von-doom" } as Source,
};
