import type { EarthKey, Source } from "./types";

/**
 * Essential characters. Backstories = on-screen events only, our own words.
 * `actor` is listed in Disney's official Doomsday cast; `role` says whether Disney's page names the role.
 */
export interface Char {
  slug: string;
  name: string;
  alias?: string;
  actor: string;
  roleNamedByDisney: boolean;
  inDoomsdayCast: boolean;
  earth: EarthKey;
  group: "doom" | "avengers" | "new-avengers" | "wakanda" | "fantastic-four" | "x-men" | "other";
  appearances: string[]; // title slugs, in release order
  backstory: string[];
  powers: string;
  source: Source;
}

const os = (ref: string): Source => ({ kind: "onscreen", ref });

export const groupLabel: Record<Char["group"], string> = {
  doom: "Doom",
  avengers: "Avengers",
  "new-avengers": "New Avengers",
  wakanda: "Wakandans",
  "fantastic-four": "Fantastic Four",
  "x-men": "X-Men",
  other: "Also on Doom's trail",
};

export const characters: Char[] = [
  {
    slug: "doctor-doom", name: "Victor von Doom", alias: "Doctor Doom", actor: "Robert Downey Jr.", roleNamedByDisney: true, inDoomsdayCast: true, earth: "828", group: "doom",
    appearances: ["the-fantastic-four-first-steps", "avengers-endgame-encore", "visionquest", "spider-man-brand-new-day", "avengers-doomsday"],
    backstory: [
      "In every scene so far, Doom's face stays hidden. He first appears in First Steps' mid-credits scene on Earth-828, sitting beside baby Franklin Richards with his mask in his hand.",
      "In Avengers: Endgame Encore, he tells Bruce Banner he has come to collect him, and a final tag shows him forging his mask. In VisionQuest's post-credits scene, he lifts the rubble off Wanda Maximoff: “Scarlet Witch, awaken. Your power will be mine.”",
      "In the Brand New Day re-release, Strange warns Wong that whoever is causing the incursions is taking the people who could stop them. See Doom's Trail for every sighting.",
    ],
    powers: "Shown using green magic and wearing a forged metal mask and armor.",
    source: os("First Steps (2025); Endgame Encore, VisionQuest, Brand New Day re-release (2026)"),
  },
  {
    slug: "steve-rogers", name: "Steve Rogers", alias: "Captain America", actor: "Chris Evans", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["captain-america-the-first-avenger", "the-avengers", "captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "avengers-endgame-encore", "avengers-doomsday"],
    backstory: [
      "A frail young man from Brooklyn given the super-soldier serum in World War II. He went into the Arctic ice and woke up seventy years later.",
      "He led the Avengers, broke with Tony Stark over the Sokovia Accords to protect Bucky, and fought Thanos. After returning the Infinity Stones, he stayed in the past to live with Peggy Carter, and came back old to give Sam Wilson his shield.",
      "Endgame Encore picks up after his dance with Peggy: Loki knocks at the door, saying he can help them both.",
    ],
    powers: "Peak human strength, speed and healing; a vibranium shield; once lifted Mjolnir.",
    source: os("Captain America films; Avengers films"),
  },
  {
    slug: "thor", name: "Thor", actor: "Chris Hemsworth", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["thor", "the-avengers", "thor-the-dark-world", "avengers-age-of-ultron", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "avengers-doomsday"],
    backstory: [
      "The Asgardian god of thunder, exiled to Earth by his father Odin to learn humility. He fought beside the Avengers from the start.",
      "He lost his mother, his father, his brother Loki, Asgard itself and his hammer. He forged Stormbreaker and struck Thanos, but not in time to stop the Snap.",
      "Last seen raising Gorr's daughter after Jane Foster's death, in Thor: Love and Thunder.",
    ],
    powers: "Control of lightning, superhuman strength, the axe Stormbreaker.",
    source: os("Thor films; Avengers films"),
  },
  {
    slug: "sam-wilson", name: "Sam Wilson", alias: "Captain America", actor: "Anthony Mackie", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["captain-america-the-winter-soldier", "captain-america-civil-war", "avengers-endgame", "the-falcon-and-the-winter-soldier", "captain-america-brave-new-world", "avengers-doomsday"],
    backstory: [
      "A former pararescue airman who became the Falcon at Steve Rogers's side.",
      "Steve gave him the shield in Endgame. After doubting he should carry it, he took up the name Captain America in The Falcon and the Winter Soldier.",
      "In Brave New World he stops the Red Hulk. In its mid-credits scene, Samuel Sterns warns him there are other Earths out there.",
    ],
    powers: "Vibranium wings, the shield, a drone called Redwing.",
    source: os("The Falcon and the Winter Soldier; Brave New World"),
  },
  {
    slug: "bucky-barnes", name: "Bucky Barnes", alias: "Winter Soldier", actor: "Sebastian Stan", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "new-avengers",
    appearances: ["captain-america-the-first-avenger", "captain-america-the-winter-soldier", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "the-falcon-and-the-winter-soldier", "thunderbolts", "avengers-doomsday"],
    backstory: [
      "Steve Rogers's best friend, thought dead in World War II. HYDRA turned him into the brainwashed assassin the Winter Soldier.",
      "Freed in Wakanda, he fought Thanos and made amends with Sam Wilson.",
      "In Thunderbolts* he is a congressman who joins the team, now named the New Avengers.",
    ],
    powers: "Super-soldier serum; a vibranium arm.",
    source: os("Captain America films; Thunderbolts*"),
  },
  {
    slug: "yelena-belova", name: "Yelena Belova", actor: "Florence Pugh", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "new-avengers",
    appearances: ["black-widow", "hawkeye", "thunderbolts", "avengers-doomsday"],
    backstory: [
      "Trained in the Red Room alongside Natasha Romanoff, whom she grew up thinking of as her sister.",
      "She went after Clint Barton for Natasha's death and learned the truth about Natasha's sacrifice.",
      "In Thunderbolts* she leads the misfit team that reaches Bob in the darkness, and is presented as one of the New Avengers.",
    ],
    powers: "Red Room spy and combat training.",
    source: os("Black Widow; Hawkeye; Thunderbolts*"),
  },
  {
    slug: "red-guardian", name: "Alexei Shostakov", alias: "Red Guardian", actor: "David Harbour", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "new-avengers",
    appearances: ["black-widow", "thunderbolts", "avengers-doomsday"],
    backstory: [
      "The Soviet answer to Captain America and Yelena's father figure.",
      "Rescued from prison by Natasha and Yelena, he joins Yelena again in Thunderbolts*.",
    ],
    powers: "A Soviet super-soldier serum.",
    source: os("Black Widow; Thunderbolts*"),
  },
  {
    slug: "john-walker", name: "John Walker", alias: "U.S. Agent", actor: "Wyatt Russell", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "new-avengers",
    appearances: ["the-falcon-and-the-winter-soldier", "thunderbolts", "avengers-doomsday"],
    backstory: [
      "Briefly the government's Captain America. He took the super-soldier serum and killed a man in public with the shield.",
      "Stripped of the title, he became U.S. Agent for Valentina Allegra de Fontaine, and ends up on the Thunderbolts.",
    ],
    powers: "Super-soldier serum.",
    source: os("The Falcon and the Winter Soldier; Thunderbolts*"),
  },
  {
    slug: "ghost", name: "Ava Starr", alias: "Ghost", actor: "Hannah John-Kamen", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "new-avengers",
    appearances: ["ant-man-and-the-wasp", "thunderbolts", "avengers-doomsday"],
    backstory: [
      "A quantum accident left her phasing in and out of reality. Janet van Dyne eased her pain.",
      "She becomes one of Valentina's operatives, then one of the Thunderbolts.",
    ],
    powers: "Phasing through solid matter.",
    source: os("Ant-Man and the Wasp; Thunderbolts*"),
  },
  {
    slug: "bob-sentry", name: "Bob", alias: "Sentry", actor: "Lewis Pullman", roleNamedByDisney: false, inDoomsdayCast: true, earth: "616", group: "new-avengers",
    appearances: ["thunderbolts", "avengers-doomsday"],
    backstory: [
      "A confused man who wakes in Valentina's vault. He is the result of her experiment to create a super-powered protector, the Sentry.",
      "He also carries a dark side, the Void. The Thunderbolts reach him in the darkness.",
    ],
    powers: "Shown with immense strength, flight and the power of the Void.",
    source: os("Thunderbolts*"),
  },
  {
    slug: "reed-richards", name: "Reed Richards", alias: "Mister Fantastic", actor: "Pedro Pascal", roleNamedByDisney: true, inDoomsdayCast: true, earth: "828", group: "fantastic-four",
    appearances: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    backstory: [
      "Scientist and leader of Earth-828's Fantastic Four, who got their powers from cosmic rays on a space mission.",
      "He and Sue refuse Galactus's demand for their son, Franklin.",
    ],
    powers: "Can stretch his body to any shape.",
    source: os("The Fantastic Four: First Steps"),
  },
  {
    slug: "sue-storm", name: "Sue Storm", alias: "Invisible Woman", actor: "Vanessa Kirby", roleNamedByDisney: true, inDoomsdayCast: true, earth: "828", group: "fantastic-four",
    appearances: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    backstory: [
      "Member of the Fantastic Four and Franklin's mother. She pushes Galactus into a portal to save her world.",
      "Four years later, in the mid-credits scene, she finds Doom sitting with her son.",
    ],
    powers: "Invisibility and force fields.",
    source: os("The Fantastic Four: First Steps"),
  },
  {
    slug: "johnny-storm", name: "Johnny Storm", alias: "Human Torch", actor: "Joseph Quinn", roleNamedByDisney: true, inDoomsdayCast: true, earth: "828", group: "fantastic-four",
    appearances: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    backstory: ["Sue's brother and the team's flyer. He decodes the Silver Surfer's signals in First Steps."],
    powers: "Bursts into flame and flies.",
    source: os("The Fantastic Four: First Steps"),
  },
  {
    slug: "ben-grimm", name: "Ben Grimm", alias: "The Thing", actor: "Ebon Moss-Bachrach", roleNamedByDisney: true, inDoomsdayCast: true, earth: "828", group: "fantastic-four",
    appearances: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    backstory: ["Reed's best friend, turned into a being of orange rock by the cosmic rays."],
    powers: "Superhuman strength and rock-hard skin.",
    source: os("The Fantastic Four: First Steps"),
  },
  {
    slug: "scott-lang", name: "Scott Lang", alias: "Ant-Man", actor: "Paul Rudd", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["ant-man", "captain-america-civil-war", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania", "avengers-doomsday"],
    backstory: [
      "Ex-con turned Ant-Man. Trapped in the Quantum Realm during the Snap, he escaped five years later and gave the Avengers the idea for the time heist.",
      "In Quantumania, he fights Kang the Conqueror.",
    ],
    powers: "The Ant-Man suit lets him shrink or grow.",
    source: os("Ant-Man films; Endgame"),
  },
  {
    slug: "cassie-lang", name: "Cassie Lang", actor: "Kathryn Newton", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["ant-man", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania", "avengers-doomsday"],
    backstory: ["Scott's daughter. In Quantumania, she builds the device that pulls her family into the Quantum Realm, and fights in her own suit."],
    powers: "Her own size-changing suit.",
    source: os("Ant-Man and the Wasp: Quantumania"),
  },
  {
    slug: "shang-chi", name: "Shang-Chi", alias: "Shaun", actor: "Simu Liu", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["shang-chi", "avengers-doomsday"],
    backstory: [
      "Trained as an assassin by his father, Wenwu, he fled to San Francisco and lived as Shaun.",
      "He now carries the ten rings. In the mid-credits scene, Wong, Banner and Captain Marvel find the rings are sending a signal.",
    ],
    powers: "Martial arts; the ten rings.",
    source: os("Shang-Chi and the Legend of the Ten Rings"),
  },
  {
    slug: "joaquin-torres", name: "Joaquin Torres", alias: "Falcon", actor: "Danny Ramirez", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["the-falcon-and-the-winter-soldier", "captain-america-brave-new-world", "avengers-doomsday"],
    backstory: ["An Air Force officer who helped Sam Wilson, and the new Falcon at his side in Brave New World."],
    powers: "Falcon wings.",
    source: os("The Falcon and the Winter Soldier; Brave New World"),
  },
  {
    slug: "shuri", name: "Shuri", alias: "Black Panther", actor: "Letitia Wright", roleNamedByDisney: false, inDoomsdayCast: true, earth: "616", group: "wakanda",
    appearances: ["black-panther", "avengers-infinity-war", "avengers-endgame", "black-panther-wakanda-forever", "avengers-doomsday"],
    backstory: [
      "T'Challa's younger sister and Wakanda's leading scientist, who designs the Black Panther suits and Wakanda's technology.",
      "In Infinity War she tries to remove the Mind Stone from Vision without killing him, and is interrupted when Thanos's forces attack. She is lost in the Snap and returns in Endgame.",
      "After T'Challa dies, she recreates the heart-shaped herb, takes it, and becomes the new Black Panther. She defeats Namor but spares him. In the mid-credits scene she meets Toussaint, the son of T'Challa and Nakia, who tells her his Wakandan name is T'Challa.",
    ],
    powers: "Genius inventor. As Black Panther, the heart-shaped herb gives her enhanced strength, speed and senses.",
    source: os("Black Panther (2018); Avengers: Infinity War; Avengers: Endgame; Black Panther: Wakanda Forever"),
  },
  {
    slug: "mbaku", name: "M'Baku", actor: "Winston Duke", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "wakanda",
    appearances: ["black-panther", "avengers-infinity-war", "avengers-endgame", "black-panther-wakanda-forever", "avengers-doomsday"],
    backstory: ["Leader of Wakanda's Jabari tribe. He once challenged T'Challa for the throne, then fought beside him against Thanos and stood with Shuri against Namor."],
    powers: "A formidable warrior.",
    source: os("Black Panther films"),
  },
  {
    slug: "peggy-carter", name: "Peggy Carter", actor: "Hayley Atwell", roleNamedByDisney: true, inDoomsdayCast: true, earth: "616", group: "avengers",
    appearances: ["captain-america-the-first-avenger", "avengers-endgame", "avengers-endgame-encore", "avengers-doomsday"],
    backstory: [
      "A wartime agent who fought beside Steve Rogers. Steve returned to the past to live his life with her.",
      "Endgame Encore shows Loki at her door after their dance.",
    ],
    powers: "Agent training.",
    source: os("Captain America: The First Avenger; Endgame; Endgame Encore"),
  },
  {
    slug: "loki", name: "Loki", actor: "Tom Hiddleston", roleNamedByDisney: false, inDoomsdayCast: true, earth: "tva", group: "other",
    appearances: ["thor", "the-avengers", "thor-the-dark-world", "thor-ragnarok", "avengers-infinity-war", "loki", "avengers-endgame-encore", "avengers-doomsday"],
    backstory: [
      "Thor's adopted brother, the god of mischief. The Loki of the Loki series escaped with the Tesseract in 2012 and was arrested by the TVA.",
      "He now sits on a throne at the end of time, holding the branching timelines together. In Endgame Encore, he appears at Peggy Carter's door.",
    ],
    powers: "Sorcery, illusions, and the power to move through time.",
    source: os("Thor films; Loki; Endgame Encore"),
  },
  {
    slug: "gambit", name: "Gambit", actor: "Channing Tatum", roleNamedByDisney: true, inDoomsdayCast: true, earth: "tva", group: "x-men",
    appearances: ["deadpool-and-wolverine", "avengers-doomsday"],
    backstory: ["A mutant who charges objects with kinetic energy. Deadpool and Wolverine meet him among the forgotten heroes of the Void."],
    powers: "Charges playing cards and objects with explosive energy.",
    source: os("Deadpool & Wolverine"),
  },
  {
    slug: "cyclops", name: "Cyclops", actor: "James Marsden", roleNamedByDisney: true, inDoomsdayCast: true, earth: "10005", group: "x-men",
    appearances: ["x-men", "x2", "x-men-the-last-stand", "x-men-days-of-future-past", "avengers-doomsday"],
    backstory: ["Scott Summers, field leader of Xavier's X-Men. In The Last Stand, he is killed by Jean Grey as the Phoenix. After Days of Future Past rewrites history, he is alive again."],
    powers: "Optic blasts, controlled by a ruby visor.",
    source: os("X-Men films"),
  },
  {
    slug: "mystique", name: "Mystique", actor: "Rebecca Romijn", roleNamedByDisney: true, inDoomsdayCast: true, earth: "10005", group: "x-men",
    appearances: ["x-men", "x2", "x-men-the-last-stand", "avengers-doomsday"],
    backstory: ["A shapeshifting mutant and Magneto's right hand in the Brotherhood."],
    powers: "Can take any person's form.",
    source: os("X-Men films"),
  },
  {
    slug: "professor-x", name: "Charles Xavier", alias: "Professor X", actor: "Patrick Stewart", roleNamedByDisney: false, inDoomsdayCast: true, earth: "10005", group: "x-men",
    appearances: ["x-men", "x2", "x-men-the-last-stand", "x-men-days-of-future-past", "logan", "doctor-strange-multiverse-of-madness", "avengers-doomsday"],
    backstory: [
      "Founder of the X-Men and their school, the world's most powerful telepath.",
      "Patrick Stewart also appeared as the Earth-838 version of Professor X, a member of its Illuminati, in Multiverse of Madness.",
    ],
    powers: "Telepathy.",
    source: os("X-Men films; Multiverse of Madness"),
  },
  {
    slug: "magneto", name: "Erik Lehnsherr", alias: "Magneto", actor: "Ian McKellen", roleNamedByDisney: false, inDoomsdayCast: true, earth: "10005", group: "x-men",
    appearances: ["x-men", "x2", "x-men-the-last-stand", "x-men-days-of-future-past", "avengers-doomsday"],
    backstory: ["Xavier's oldest friend and enemy, who believes mutants must defend themselves against humanity. He lost his powers to the cure in The Last Stand, and they began to return in its final moments."],
    powers: "Control of magnetism and metal.",
    source: os("X-Men films"),
  },
];

export const charBy = Object.fromEntries(characters.map((c) => [c.slug, c])) as Record<string, Char>;
