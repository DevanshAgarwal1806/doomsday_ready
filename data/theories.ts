/**
 * THEORIES about Avengers: Doomsday, from fans and the entertainment press.
 * User decision (2026-12-18): theories are welcome on the spoiler page, but every one is
 * stamped THEORY, credited to who put it forward and linked. None of it is presented as fact.
 */

export type By = { outlet: string; author?: string; url: string };
export type TheoryCat = "stark" | "face" | "credits" | "deaths" | "maguire" | "antman" | "secretwars";
export type Theory = {
  id: string;
  cat: TheoryCat;
  title: string;
  claim: string;
  clues: string[];
  against?: string;
  by: By[];
};

const SLASH_END: By = { outlet: "/Film", author: "Devin Meenan", url: "https://www.slashfilm.com/2348615/avengers-doomsday-ending-explained-tony-stark-return/" };
const SLASH_OPEN: By = { outlet: "/Film", author: "Joe Roberts", url: "https://www.slashfilm.com/2348234/avengers-doomsday-opening-scene-explained-deadpool-wolverine-spider-man-deaths/" };
const MOVIEWEB: By = { outlet: "MovieWeb", author: "Tim McClelland", url: "https://movieweb.com/avengers-doomsday-ending-tony-stark-variant/" };
const COLLIDER: By = { outlet: "Collider", author: "Jeffrey Harris", url: "https://collider.com/avengers-doomsday-dr-doom-tony-stark-variant-theory-marvel/" };
const ST_SW: By = { outlet: "The Sacred Timeline", author: "Andreas Ahoniemi", url: "https://thesacredtimeline.com/guides/avengers-secret-wars-theories-after-doomsday" };
const ST_THOR: By = { outlet: "The Sacred Timeline", author: "Andreas Ahoniemi", url: "https://thesacredtimeline.com/guides/is-thor-dead-avengers-doomsday" };
const TIME: By = { outlet: "TIME", author: "James Grebey", url: "https://time.com/article/2026/12/18/everyone-who-dies-in-avengers-doomsday/" };
const YAHOO_THOR: By = { outlet: "Yahoo Entertainment / GamesRadar+", author: "Nick Staniforth", url: "https://www.yahoo.com/entertainment/movies/articles/avengers-doomsday-mightve-killed-spoiler-142820589.html" };
const KOIMOI: By = { outlet: "Koimoi", author: "Baishaly Roy", url: "https://www.koimoi.com/hollywood-news/avengers-doomsday-post-credit-scene-explained-how-are-hulk-dinosaurs-connected-to-secret-wars/" };
const KOTAKU: By = { outlet: "Kotaku", author: "Kenneth Shepard", url: "https://kotaku.com/avengers-doomsday-post-credits-scene-infinity-vision-2001010455" };
const INVERSE: By = { outlet: "Inverse", author: "Dais Johnston", url: "https://www.inverse.com/entertainment/avengers-doomsday-post-credits-scene-explained" };
const HOLO: By = { outlet: "The HoloFiles", author: "George & Josh Bate", url: "https://theholofiles.com/2026/12/17/avengers-doomsday-tobey-maguire-spider-man-death/" };
const STYLE: By = { outlet: "StyleCaster via Yahoo", author: "Lizzie Lanuza", url: "https://www.yahoo.com/entertainment/movies/articles/1-clue-basically-confirms-spoiler-175628743.html" };
const KG: By = { outlet: "Kicks & Grips", author: "Darryl Polo", url: "https://kicksandgrips.com/news/avengers-doomsday-fans-think-ant-man-may-have-survived" };
const GX: By = { outlet: "GamersExtra", author: "Quinton Johnson", url: "https://gamersextra.com/news/avengers-doomsday-fan-theory-suggests-ant-man-s-sacrifice-may-not-be-the-end/" };

export const theoryCats: { key: TheoryCat; label: string; q: string }[] = [
  { key: "stark", label: "The other Stark", q: "Who is the Tony Stark in the escape pod?" },
  { key: "face", label: "Doom’s face", q: "Why does Doom have Tony Stark’s face?" },
  { key: "credits", label: "Red Hulks & dinosaurs", q: "What is the post-credits scene setting up?" },
  { key: "deaths", label: "Thor & the fallen", q: "Is anyone really gone for good?" },
  { key: "maguire", label: "Maguire’s world", q: "Was that really Tobey Maguire’s Peter, and is he dead?" },
  { key: "antman", label: "Ant-Man", q: "Did Scott Lang actually die?" },
  { key: "secretwars", label: "Secret Wars", q: "How could Secret Wars undo all this?" },
];

export const theories: Theory[] = [
  /* ── The other Stark ── */
  {
    id: "stark-rebel", cat: "stark", title: "He leads the rebellion",
    claim: "The new Tony takes the role Reed Richards plays in the Secret Wars comics: the outsider who rallies Battleworld against God Emperor Doom.",
    clues: ["His pod lands on Doom’s new world after the ritual is finished.", "In Jonathan Hickman’s Secret Wars comics, survivors on a life raft crash onto Battleworld and challenge Doom."],
    by: [SLASH_END, MOVIEWEB],
  },
  {
    id: "stark-remembers", cat: "stark", title: "The one man who remembers",
    claim: "Everyone on Battleworld was given new memories. This Tony arrived after the spell, so he may be one of the only people who knows the world is wrong.",
    clues: ["The pod is seen escaping a collapsing world in the opening and lands in the final scene.", "The comics’ raft survivors are the only ones who remember the old multiverse."],
    by: [ST_SW],
  },
  {
    id: "stark-revenge", cat: "stark", title: "He’s out for revenge",
    claim: "Doom’s incursions destroyed this Tony’s universe. He is the sole survivor, and that makes it personal.",
    clues: ["MovieWeb identifies him as the sole survivor of “Earth-1438”.", "Doom is revealed as the cause of every incursion."],
    by: [MOVIEWEB],
  },
  {
    id: "stark-infamous", cat: "stark", title: "Doom becomes Iron Man",
    claim: "Flip it around: Secret Wars could borrow from the comic Infamous Iron Man, in which Victor von Doom puts on the Iron Man armor himself.",
    clues: ["Robert Downey Jr. now plays both Doom and a Tony Stark.", "Infamous Iron Man is a real Marvel comic run built on that idea."],
    by: [MOVIEWEB],
  },

  /* ── Doom's face ── */
  {
    id: "face-variant", cat: "face", title: "Doom is a Stark variant after all",
    claim: "In the Fantastic Four’s universe, a parallel Stark bloodline branched into the von Doom family. Same face, different man.",
    clues: ["When Thor rips off Doom’s mask he cries “Stark?!”", "Flashbacks show Doom had a similar face before his accident.", "Doom says he has killed thousands of Stark variants."],
    against: "Kevin Feige told Empire in November: “He’s Victor Von Doom.” (As quoted by Collider.) The film itself never explains the face.",
    by: [COLLIDER, SLASH_END],
  },
  {
    id: "face-mistake", cat: "face", title: "Thor saw what he wanted to see",
    claim: "The film plays it as Thor mistaking Doom for his dead friend, and that hesitation is all Doom needs.",
    clues: ["Thor freezes at the sight of the face, and Doom kills him in that moment."],
    by: [ST_SW],
  },
  {
    id: "face-doombot", cat: "face", title: "It’s a Doombot",
    claim: "The Doom we see could be one of his robot doubles. Doombots are a staple of the comics.",
    clues: ["The film doesn’t fully address whether Doom is a variant.", "Doom seems to know about many different Tony Starks."],
    by: [MOVIEWEB],
  },

  /* ── Red Hulks & dinosaurs ── */
  {
    id: "credits-domains", cat: "credits", title: "Welcome to Battleworld’s domains",
    claim: "Like the 2015 comic, Doom’s world is a patchwork of domains, each with its own inhabitants and rulers. The Red Hulks are simply one of them.",
    clues: ["In Hickman’s Secret Wars, Battleworld is split into domains ruled under God Emperor Doom.", "Koimoi ties the Red Hulk to the comic’s “Red King” and a domain of tribal Hulks."],
    by: [KOIMOI],
  },
  {
    id: "credits-arena", cat: "credits", title: "Steve’s next opponent",
    claim: "Steve ends the film as a gladiator. The scene shows the kind of thing he’ll be thrown into the arena against.",
    clues: ["Steve is last seen preparing for a fight in Battleworld’s pits.", "The Red Hulk wears what looks like gladiator armor."],
    by: [KOTAKU, ST_SW],
  },
  {
    id: "credits-devil", cat: "credits", title: "That’s Devil Dinosaur",
    claim: "The red beast is Devil Dinosaur, a Marvel comics character, making his first MCU appearance.",
    clues: ["A big red dinosaur with a rider is Devil Dinosaur’s classic look.", "The film doesn’t name it."],
    by: [KOTAKU],
  },
  {
    id: "credits-savage", cat: "credits", title: "It’s the Savage Land",
    claim: "The scene is set in a version of the Savage Land, Marvel’s hidden prehistoric jungle.",
    clues: ["Dinosaurs are the Savage Land’s calling card in the comics."],
    by: [INVERSE],
  },
  {
    id: "credits-natives", cat: "credits", title: "Battleworld has natives",
    claim: "Battleworld isn’t only populated by the heroes Doom captured. Whole peoples live there, Red Hulks included.",
    clues: ["TIME calls it unlikely that Battleworld’s residents are only Doom’s captives, citing the source comic and the Red Hulk on a T. rex."],
    by: [TIME],
  },

  /* ── Thor & the fallen ── */
  {
    id: "thor-stays", cat: "deaths", title: "Thor stays dead",
    claim: "Bringing Thor straight back would undercut the biggest death in the film, the way Endgame let its endings stand.",
    clues: ["The film frames his death as earning a place in Valhalla.", "Endgame’s deaths of Tony and Natasha were never reversed."],
    by: [ST_THOR],
  },
  {
    id: "thor-runeking", cat: "deaths", title: "Rune King Thor",
    claim: "Thor returns more powerful than ever as Rune King Thor, a level of power from the comics.",
    clues: ["Rune King Thor comes from the 1998 Thor comic’s Ragnarok story.", "The writer calls it “total conjecture”."],
    by: [YAHOO_THOR],
  },
  {
    id: "thor-corps", cat: "deaths", title: "The Thor Corps",
    claim: "Thor comes back on Battleworld as the leader of Doom’s brainwashed Thor Corps, the god-police of the Secret Wars comics.",
    clues: ["Hickman’s Secret Wars has a Thor Corps enforcing Doom’s law.", "The MCU has already shown Thor variants (Throg, What If…?)."],
    by: [YAHOO_THOR, ST_THOR],
  },
  {
    id: "thor-immune", cat: "deaths", title: "He died before the spell",
    claim: "Thor died before Doom’s ritual rewrote reality, so he may be untouched by it, and free to come back from outside it.",
    clues: ["The timing: Thor falls before the final incursion and the ritual."],
    by: [YAHOO_THOR],
  },
  {
    id: "thor-valhalla", cat: "deaths", title: "Back from Valhalla",
    claim: "Thor walks out of Valhalla, as Asgardians in the comics have before.",
    clues: ["He had the Odinforce when he died.", "Love and Thunder showed Jane Foster arriving in Valhalla, so the MCU has been there."],
    by: [ST_THOR],
  },
  {
    id: "thor-love", cat: "deaths", title: "Love carries on",
    claim: "Thor’s adopted daughter Love takes up his story.",
    clues: ["Love was given powers by Eternity’s wish in Love and Thunder."],
    by: [ST_THOR],
  },
  {
    id: "thor-stormbreaker", cat: "deaths", title: "Stormbreaker is the key",
    claim: "Doom keeps Thor’s axe. Weapons in the MCU choose their owners, and Stormbreaker may not stay his.",
    clues: ["Doom is shown taking the blood-covered axe."],
    by: [ST_THOR],
  },
  {
    id: "deaths-reset", cat: "deaths", title: "Secret Wars undoes most of it",
    claim: "Secret Wars rebuilds the multiverse and brings back most of the dead, but the two deaths with the most weight, Thor and James Rogers, stay.",
    clues: ["The 2015 comic ends with the multiverse rebuilt.", "Endgame reversed the Snap."],
    against: "TIME expects James to be the one brought back: Secret Wars “will probably undo the spell and bring this kid back somehow”.",
    by: [ST_SW, TIME],
  },
  {
    id: "deaths-hemsworth", cat: "deaths", title: "Is this Hemsworth’s exit?",
    claim: "Thor’s death may be a sign Chris Hemsworth is stepping away from the role, a debate that also followed Endgame.",
    clues: ["TIME says it’s “easy to see this as a sign” he is leaving."],
    by: [TIME],
  },
  {
    id: "deaths-xavier", cat: "deaths", title: "Professor X’s last stand",
    claim: "It isn’t made clear whether the witch’s spell kills Charles Xavier, but this is very likely the last we’ll see of him.",
    clues: ["Doomsday is Patrick Stewart’s final film; he died in October 2026."],
    by: [TIME],
  },

  /* ── Maguire's world ── */
  {
    id: "maguire-variant", cat: "maguire", title: "That wasn’t Raimi’s Peter",
    claim: "The Spider-Man who falls in the opening is a never-before-seen variant who happens to look like Tobey Maguire’s Peter.",
    clues: ["He uses mechanical web-shooters; Maguire’s Peter always had organic webs.", "A sign in the background reads “Weekly Bugle”, not Daily Bugle."],
    against: "The writers admit it themselves: “denial is the first stage of grief.”",
    by: [HOLO],
  },
  {
    id: "maguire-returns", cat: "maguire", title: "He’ll be back",
    claim: "Secret Wars could reinstate his universe, and him with it, just as the comics rebuild the multiverse world by world.",
    clues: ["The Secret Wars comics “always find a way to bring back dead characters”.", "His final shot shows him falling; we never see him land."],
    by: [STYLE, SLASH_OPEN],
  },
  {
    id: "maguire-gone", cat: "maguire", title: "This is goodbye",
    claim: "His world is shown exploding in a wide shot. This may be the last time we see Maguire’s Spider-Man.",
    clues: ["Magneto sends the bomb into his world and it is destroyed.", "There’s no sign of him later among Doom’s captives, though Tom Holland’s Peter is there."],
    by: [SLASH_OPEN, STYLE],
  },

  /* ── Ant-Man ── */
  {
    id: "antman-quantum", cat: "antman", title: "He shrank into the Quantum Realm",
    claim: "Scott took Pym Particles with him. He destroyed the cannon, then shrank into the Quantum Realm before the blast reached him.",
    clues: ["He takes Pym Particles before the mission.", "He survived five years in the Quantum Realm before Endgame.", "We see the explosion, not his body."],
    against: "Fans point out it would be his third escape through the Quantum Realm, and the film counts him among the dead.",
    by: [KG, GX],
  },
  {
    id: "antman-cake", cat: "antman", title: "The cake recipe is a code",
    claim: "The cake recipe Scott shares with Cassie in his goodbye call hides instructions for making Pym Particles, so Cassie can bring him back.",
    clues: ["The goodbye call and the recipe get a lot of screen time for a farewell."],
    by: [KG, GX],
  },

  /* ── Secret Wars ── */
  {
    id: "sw-molecule", cat: "secretwars", title: "Reed and Molecule Man fix it",
    claim: "As in the comics, Reed Richards and the Molecule Man take Doom’s power and rebuild the multiverse. Secret Wars becomes a soft reboot.",
    clues: ["That is how Hickman’s 2015 Secret Wars ends."],
    by: [MOVIEWEB, SLASH_END],
  },
  {
    id: "sw-vault", cat: "secretwars", title: "The frozen heroes break out",
    claim: "The heroes in Doom’s vault (Scarlet Witch, Hulk, Captain Marvel, Doctor Strange and more) return, and Wanda’s power could be what undoes his spell.",
    clues: ["Doom keeps them in stasis rather than killing them.", "In the comics, Doctor Strange is Doom’s sheriff on Battleworld."],
    by: [ST_SW],
  },
  {
    id: "sw-ff", cat: "secretwars", title: "The Fantastic Four turn on Doom",
    claim: "The altered Fantastic Four won’t stay loyal. In the comics, Franklin and his sister Valeria help build a new multiverse.",
    clues: ["Sue’s black dress reads as her villainous “Malice” look.", "Franklin is in Doom’s vault."],
    by: [ST_SW],
  },
];

/** Small scene details reported by recaps. Facts, but credited, since we haven't seen the film ourselves. */
export const spotted: { text: string; by: By[] }[] = [
  { text: "AC/DC’s “Back in Black”, the song from Iron Man’s opening, plays as the credits roll.", by: [SLASH_END, COLLIDER] },
  { text: "When Thor tears off Doom’s mask, he cries “Stark?!”", by: [COLLIDER, ST_SW] },
  { text: "Doom says he has killed thousands of Stark variants.", by: [COLLIDER, ST_SW] },
  { text: "The escape pod carries the logo of Stark Solutions, the company Tony founds in the comics after losing Stark Industries.", by: [MOVIEWEB, KOTAKU] },
  { text: "Deadpool and Wolverine seem to die in the opening blast, but turn up later in Doom’s force fields, saved for his collection.", by: [SLASH_OPEN, TIME] },
  { text: "Steve ends the film in Battleworld’s gladiator pits, preparing for a fight.", by: [MOVIEWEB, TIME] },
  { text: "Maguire’s Spider-Man wears a new metal suit, based on Alex Ross’s concept art for the Raimi films.", by: [SLASH_OPEN] },
  { text: "Doom keeps Thor’s axe, Stormbreaker.", by: [ST_THOR] },
];
