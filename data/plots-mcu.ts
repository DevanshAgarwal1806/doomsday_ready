/**
 * Plots in our own words, describing on-screen events only (no interpretation).
 * Titles marked `official` use only the studio's published synopsis, because we
 * have not verified their full on-screen story.
 */
/**
 * `recap`: for 2026 titles only. What happens, built only from plot points that at least
 * two published recaps describe the same way. Shown under its own "Per recaps" stamp,
 * never mixed with on-screen or official facts.
 */
export type Recap = { text: string[]; sources: { ref: string; url: string }[] };
export type PlotEntry = { short: string; full: string[]; official?: { ref: string; url?: string }; recap?: Recap };

export const plotsMcu: Record<string, PlotEntry> = {
  "iron-man": {
    short: "Captured in Afghanistan, weapons maker Tony Stark builds an armored suit to escape, then rebuilds himself as Iron Man.",
    full: [
      "Billionaire Tony Stark is ambushed while demonstrating a missile in Afghanistan. With shrapnel near his heart, he is kept alive by an electromagnet built by fellow captive Yinsen, and is ordered to build weapons for the Ten Rings.",
      "Instead he builds a miniature arc reactor and a crude armored suit and escapes. Back home, he shuts down Stark Industries' weapons division and secretly perfects a sleek new suit.",
      "He discovers his business partner Obadiah Stane has been selling Stark weapons to terrorists and building his own armor. Tony defeats Stane, then tells the press: “I am Iron Man.” After the credits, Nick Fury visits him about “the Avengers Initiative.”",
    ],
  },
  "the-incredible-hulk": {
    short: "On the run from the U.S. Army, Bruce Banner hunts for a cure, until a soldier becomes the monstrous Abomination.",
    full: [
      "After a gamma-radiation experiment turns him into the Hulk, Bruce Banner hides in Brazil and tries to control his transformations while hunting for a cure.",
      "General Thaddeus Ross tracks him down, using soldier Emil Blonsky, who is enhanced with a version of the super-soldier serum. Banner reunites with Betty Ross and finds scientist Samuel Sterns.",
      "Blonsky forces Sterns to transform him into the Abomination, who rampages through Harlem. Banner chooses to become the Hulk to stop him. At the end, Tony Stark tells General Ross that a team is being put together.",
    ],
  },
  "iron-man-2": {
    short: "With the world knowing he's Iron Man, a dying Tony Stark faces a rival with whip-like arc weapons and a government that wants his suit.",
    full: [
      "The palladium in Tony's arc reactor is slowly poisoning him. The U.S. government demands he hand over the Iron Man technology, and rival Justin Hammer wants to beat him to it.",
      "Ivan Vanko, whose father worked with Howard Stark, attacks Tony at the Monaco Grand Prix with electrified whips. Hammer breaks Vanko out to build drones for him.",
      "Nick Fury and Natasha Romanoff step in. Tony uses a message left by his father to create a new element for his reactor. With James Rhodes in the War Machine armor, he defeats Vanko's drones at the Stark Expo.",
    ],
  },
  thor: {
    short: "Banished to Earth by Odin, the arrogant prince Thor must prove himself worthy of his hammer while his brother Loki seizes Asgard.",
    full: [
      "On the eve of his coronation, Thor leads a reckless attack on the Frost Giants of Jotunheim. Odin strips him of his power and his hammer, Mjolnir, and casts him down to Earth.",
      "In New Mexico, Thor meets scientist Jane Foster. Mjolnir lies in a crater that S.H.I.E.L.D. has sealed off, and Thor cannot lift it. Loki learns he is actually a Frost Giant adopted by Odin, and takes the throne while Odin sleeps.",
      "Loki sends the Destroyer to kill Thor. Thor offers his own life to save his friends, proves himself worthy, and Mjolnir returns to him. He destroys the Bifrost bridge to stop Loki, cutting himself off from Jane. Loki falls into the void.",
    ],
  },
  "captain-america-the-first-avenger": {
    short: "In World War II, frail Steve Rogers becomes the super-soldier Captain America and takes on the Red Skull.",
    full: [
      "During World War II, Steve Rogers is too sickly to enlist, but Dr. Abraham Erskine chooses him for a super-soldier program. The serum turns him into a peak human soldier. Erskine is assassinated moments later.",
      "At first, Steve is used as a costumed mascot selling war bonds. He goes rogue to rescue captured soldiers, including his best friend Bucky Barnes, and leads the Howling Commandos against HYDRA alongside Agent Peggy Carter.",
      "Bucky falls from a train during a mission. Steve stops the Red Skull, who is using the Tesseract's power, and crashes the Skull's bomber into the Arctic ice. He wakes up in present-day New York, seventy years later.",
    ],
  },
  "the-avengers": {
    short: "Nick Fury assembles Earth's mightiest heroes to stop Loki and an alien army invading New York.",
    full: [
      "Loki steals the Tesseract from S.H.I.E.L.D. and takes control of Clint Barton and Dr. Erik Selvig. Nick Fury brings together Iron Man, Captain America, Thor, Bruce Banner, Black Widow and Hawkeye.",
      "Loki lets himself be captured to turn the team against itself. On the S.H.I.E.L.D. Helicarrier, he triggers the Hulk and escapes, and Agent Phil Coulson is killed.",
      "Loki opens a portal over New York and the Chitauri pour through. The Avengers fight together. Iron Man flies a nuclear missile through the portal into space, and the portal is closed. In a mid-credits scene, the alien behind Loki's army is revealed: Thanos.",
    ],
  },
  "iron-man-3": {
    short: "Haunted by New York, Tony Stark loses everything to the terrorist known as the Mandarin and must rebuild without his suits.",
    full: [
      "After the Battle of New York, Tony is having panic attacks and building suit after suit. A terrorist called the Mandarin is claiming responsibility for a string of bombings.",
      "Tony's home is destroyed, and he is stranded in Tennessee. He finds out that the “Mandarin” is an actor, Trevor Slattery, and that the bombings are failures of Extremis, a program run by Aldrich Killian.",
      "Killian kidnaps Pepper Potts and the President. Tony and Rhodey take Killian down with an army of remote-controlled suits, and Pepper, now affected by Extremis, finishes him. Tony has the shrapnel removed from his chest.",
    ],
  },
  "thor-the-dark-world": {
    short: "Thor must protect Jane Foster after she absorbs the Aether, a weapon the Dark Elf Malekith wants back.",
    full: [
      "Jane Foster finds a passage between worlds and absorbs the Aether, an ancient force of darkness (later revealed to be one of the Infinity Stones). Thor brings her to Asgard.",
      "Malekith and his Dark Elves attack Asgard to retrieve the Aether. Thor's mother, Frigga, is killed. Thor frees Loki from prison to help him escape Asgard.",
      "Loki appears to die. Thor defeats Malekith in London during a cosmic alignment. Back on Asgard, Loki is secretly on the throne disguised as Odin. The Aether is given to the Collector for safekeeping.",
    ],
  },
  "captain-america-the-winter-soldier": {
    short: "Steve Rogers uncovers HYDRA hidden inside S.H.I.E.L.D. and comes face to face with a deadly assassin: his old friend Bucky.",
    full: [
      "Steve works for S.H.I.E.L.D. but distrusts its secrets. Nick Fury is attacked by a masked assassin called the Winter Soldier, and Steve becomes a fugitive.",
      "With Natasha Romanoff and new ally Sam Wilson, Steve learns HYDRA has been growing inside S.H.I.E.L.D. since World War II. Alexander Pierce plans to use three Helicarriers to kill millions of people HYDRA sees as threats.",
      "The Winter Soldier is Bucky Barnes, brainwashed by HYDRA. Steve, Natasha and Sam bring down the Helicarriers, and S.H.I.E.L.D. collapses. Bucky pulls Steve out of the river, then disappears.",
    ],
  },
  "guardians-of-the-galaxy": {
    short: "A crew of space outlaws, led by Peter Quill, team up to stop Ronan the Accuser from destroying a planet with an Infinity Stone.",
    full: [
      "Peter Quill, taken from Earth as a boy, steals an orb that bounty hunters, the Kree warrior Ronan and Thanos's daughter Gamora all want.",
      "Quill, Gamora, Rocket, Groot and Drax end up in prison together and escape. The Collector reveals the orb holds an Infinity Stone. Ronan takes it and sets off to destroy the planet Xandar.",
      "The group, now calling themselves the Guardians of the Galaxy, hold the Stone together and survive its power to destroy Ronan. Groot sacrifices himself, but a sapling sprouts from his remains.",
    ],
  },
  "avengers-age-of-ultron": {
    short: "Tony Stark's peacekeeping AI, Ultron, decides humanity must be wiped out, and the Avengers must stop him.",
    full: [
      "The Avengers recover Loki's scepter from HYDRA and meet the twins Wanda and Pietro Maximoff. Tony Stark and Bruce Banner use the stone in the scepter to build Ultron, an AI meant to protect Earth.",
      "Ultron decides humanity is the threat. Wanda gives the Avengers terrible visions, and the Hulk rampages through Johannesburg. Ultron tries to build a new body using the Mind Stone.",
      "The Avengers take the body, and it awakens as Vision. In Sokovia, Ultron lifts a city into the sky. Pietro dies saving Clint Barton. The city is destroyed in the air, and Vision destroys the last Ultron.",
    ],
  },
  "ant-man": {
    short: "Ex-con Scott Lang is recruited by scientist Hank Pym to wear the shrinking Ant-Man suit and pull off a heist.",
    full: [
      "Scott Lang is out of prison and trying to be there for his daughter, Cassie. Hank Pym tricks him into stealing the Ant-Man suit, which can shrink its wearer.",
      "Pym's former protégé Darren Cross is close to perfecting his own shrinking suit, the Yellowjacket. With Hope van Dyne, Pym trains Scott to stop him.",
      "Scott breaks into Pym Tech to sabotage the Yellowjacket, then fights Cross, finally in Cassie's bedroom. To stop him, Scott shrinks into the subatomic Quantum Realm and finds his way back. In a mid-credits scene, Hope is given the Wasp suit.",
    ],
  },
  "captain-america-civil-war": {
    short: "A UN accord to control the Avengers splits the team in two, and a secret about Bucky Barnes turns Steve and Tony against each other.",
    full: [
      "After a mission in Lagos goes wrong, the UN drafts the Sokovia Accords to place the Avengers under government control. Tony supports the Accords; Steve refuses to sign.",
      "A bombing at the signing in Vienna kills King T'Chaka of Wakanda, and Bucky is framed. Steve shields him. The heroes take sides and clash at an airport in Germany; Tony recruits a young Spider-Man, and T'Challa joins as Black Panther.",
      "The bombing was planned by Helmut Zemo, who shows Tony footage of Bucky killing Tony's parents while brainwashed. Tony attacks Bucky, and Steve fights Tony. Steve leaves his shield behind. Bucky chooses to go back into cryo-sleep in Wakanda.",
    ],
  },
  "doctor-strange": {
    short: "After a car crash ruins his hands, surgeon Stephen Strange learns the mystic arts and defends Earth from the Dark Dimension.",
    full: [
      "Brilliant, arrogant neurosurgeon Stephen Strange is badly injured in a car crash. Desperate to heal his hands, he travels to Kamar-Taj in Nepal and meets the Ancient One.",
      "He learns magic alongside Mordo and Wong. The sorcerer Kaecilius wants to bring Earth into the Dark Dimension, ruled by Dormammu.",
      "Strange uses the Eye of Agamotto, which holds the Time Stone, to trap Dormammu in a time loop until Dormammu agrees to leave Earth. Strange becomes guardian of the New York Sanctum.",
    ],
  },
  "guardians-of-the-galaxy-vol-2": {
    short: "Peter Quill meets his father, Ego, a living planet, and the Guardians learn what family really means.",
    full: [
      "The Guardians anger the Sovereign and are rescued by Ego, who reveals he is Peter's father. Ego is a Celestial, a being who has formed a living planet around himself.",
      "Ego plans to remake every world in his image, and Peter is needed to help him. Ego also reveals that he gave Peter's mother the tumor that killed her.",
      "The Guardians destroy Ego, with help from Nebula and Yondu. Yondu gives his life to save Peter, and the Ravagers come to his funeral.",
    ],
  },
  "spider-man-homecoming": {
    short: "Peter Parker balances high school and his mentor Tony Stark's expectations while facing the winged Vulture.",
    full: [
      "After Civil War, Peter Parker is back in Queens, waiting for another mission from Tony Stark. He finds a gang selling weapons made from alien technology.",
      "The gang is led by Adrian Toomes, who uses a winged suit as the Vulture. Tony takes Peter's suit away after a ferry nearly sinks.",
      "Peter discovers Toomes is the father of his homecoming date, Liz. In his homemade suit, he stops Toomes from hijacking a plane and saves Toomes's life. Peter turns down a place with the Avengers. At the end, Aunt May sees him in the suit.",
    ],
  },
  "thor-ragnarok": {
    short: "Stranded on a gladiator planet, Thor must escape and stop Hela, the goddess of death, from destroying Asgard.",
    full: [
      "Odin dies, releasing his firstborn, Hela. She destroys Mjolnir and claims Asgard. Thor and Loki are thrown into space and land on Sakaar.",
      "The Grandmaster forces Thor into a gladiator fight against his champion: the Hulk. Thor, Hulk, Loki and Valkyrie escape back to Asgard.",
      "Thor realizes he cannot beat Hela, so he releases Surtur, who destroys Asgard and Hela with it. The Asgardians leave on a ship. In a mid-credits scene, a huge ship looms over them.",
    ],
  },
  "black-panther": {
    short: "T'Challa becomes king of Wakanda, until Erik Killmonger arrives to claim the throne.",
    full: [
      "After his father's death, T'Challa returns to Wakanda, a hidden nation built on vibranium, to become king and the Black Panther.",
      "Erik Killmonger, T'Challa's cousin who grew up in Oakland, challenges him for the throne in ritual combat and appears to kill him. Killmonger plans to arm oppressed people around the world with Wakandan weapons.",
      "T'Challa survives and comes back to defeat Killmonger. At the end, he decides to open Wakanda to the world, starting with an outreach center in Oakland. In the post-credits scene, Bucky Barnes is in Wakanda.",
    ],
  },
  "avengers-infinity-war": {
    short: "Thanos sets out to gather all six Infinity Stones and wipe out half of all life, and the heroes fail to stop him.",
    full: [
      "Thanos attacks the Asgardian refugee ship, kills Loki, and takes the Space Stone. His children attack Earth to get the Mind Stone from Vision and the Time Stone from Doctor Strange.",
      "The heroes split up. Thor goes to forge a new weapon, Stormbreaker. Thanos sacrifices Gamora to get the Soul Stone. On Titan, Strange looks at over fourteen million futures and finds just one where they win. He hands Thanos the Time Stone.",
      "In Wakanda, Wanda destroys the Mind Stone, but Thanos reverses time and takes it. Thor strikes him, but not in the head. Thanos snaps his fingers, and half of all life turns to dust. The post-credits scene shows Nick Fury paging Captain Marvel.",
    ],
  },
  "ant-man-and-the-wasp": {
    short: "Scott Lang teams up with Hope van Dyne to rescue her mother from the Quantum Realm while dodging the phasing Ghost.",
    full: [
      "Scott Lang is under house arrest after Civil War. Hank Pym and Hope van Dyne believe Janet van Dyne, lost for decades, is alive in the Quantum Realm.",
      "Their lab is targeted by Ava Starr, known as Ghost, who keeps phasing through objects and needs quantum energy to survive, and by a black-market dealer.",
      "Hank brings Janet back. Janet eases Ava's pain. In the mid-credits scene, Scott goes into the Quantum Realm, and the Snap happens while he is there, leaving him stuck.",
    ],
  },
  "captain-marvel": {
    short: "In 1995, the Kree warrior Vers lands on Earth and discovers she is Carol Danvers, a U.S. Air Force pilot.",
    full: [
      "Vers is a Kree soldier with no memory of her past. During a fight with the shapeshifting Skrulls, she crashes into a Blockbuster video store on Earth in 1995 and meets young S.H.I.E.L.D. agent Nick Fury.",
      "She learns she is Carol Danvers, a pilot who absorbed energy from a light-speed engine. The Kree, including her commander Yon-Rogg, have been lying to her, and the Skrulls are refugees.",
      "Carol unlocks her full power and helps the Skrulls escape. She gives Fury a pager for emergencies. Fury names his new initiative after her call sign: “Avenger.”",
    ],
  },
  "avengers-endgame": {
    short: "Five years after the Snap, the surviving Avengers travel through time to undo it, at a heavy cost.",
    full: [
      "The survivors find Thanos, but he has already destroyed the Stones, and Thor kills him. Five years later, Scott Lang escapes the Quantum Realm, and the team uses it to travel back in time and collect the Stones in a “time heist.”",
      "Natasha dies on Vormir for the Soul Stone. The Hulk snaps everyone back. The Thanos of 2014 follows them to the present and attacks with his army.",
      "Everyone returns, through portals, and battles Thanos. Tony Stark takes the Stones and snaps Thanos and his army away, and dies. Steve returns the Stones to their places in time, stays in the past with Peggy, and gives his shield to Sam Wilson.",
    ],
  },
  "spider-man-far-from-home": {
    short: "On a school trip to Europe, Peter Parker is pulled into a fight beside a new hero called Mysterio, who isn't what he seems.",
    full: [
      "The world mourns Tony Stark. On a school trip to Europe, Peter is approached by Nick Fury and meets Quentin Beck, who calls himself Mysterio and claims to be from another Earth.",
      "Peter gives Beck EDITH, Tony's drone system. Beck is a former Stark employee using illusions to fake the monster attacks.",
      "Peter defeats Mysterio in London. In the mid-credits scene, Beck's doctored video frames Spider-Man for the attacks, and J. Jonah Jameson reveals that Spider-Man is Peter Parker. In the post-credits scene, “Fury” turns out to be the Skrull Talos.",
    ],
  },
  "black-widow": {
    short: "Natasha Romanoff confronts her past and her fake “family” to destroy the Red Room that made her.",
    full: [
      "After Civil War, Natasha is on the run. Her “sister” Yelena Belova sends her vials of an antidote that frees the minds of Red Room Widows.",
      "The two sisters break out Alexei Shostakov, the Red Guardian, and reunite with Melina. Dreykov still controls an army of Widows, as well as the masked assassin Taskmaster.",
      "Natasha frees the Widows and destroys the Red Room. Taskmaster is revealed as Antonia, Dreykov's daughter. In the post-credits scene, Valentina Allegra de Fontaine tells Yelena that Clint Barton killed Natasha.",
    ],
  },
  "shang-chi": {
    short: "Shang-Chi is drawn back into the world of his father, Wenwu, the leader of the Ten Rings, and has to face the past he ran from.",
    full: [
      "Shang-Chi is living in San Francisco as a parking valet named Shaun. He was trained as an assassin by his father, Wenwu, who has been using the ten rings to become an immortal warlord.",
      "Wenwu believes he hears his late wife calling from her village, Ta Lo, behind a sealed gate. He plans to break it open.",
      "Behind the gate is the Dweller-in-Darkness. Wenwu dies saving Shang-Chi, who now carries the rings. In the mid-credits scene, Wong, Captain Marvel and Bruce Banner find that the rings are sending out a signal.",
    ],
  },
  eternals: {
    short: "Immortal beings who have lived secretly on Earth for 7,000 years reunite and discover what their creators really want.",
    full: [
      "The Eternals were sent by the Celestial Arishem to protect humanity from creatures called Deviants. They have lived in hiding for millennia.",
      "Sersi learns that Earth is the egg of a Celestial, Tiamut, and that the Eternals were sent to make sure it hatches, which will destroy the planet.",
      "The Eternals split over whether to stop the Emergence. They stop it, but Arishem takes Sersi, Kingo and Phastos. In a mid-credits scene, Eros, brother of Thanos, appears.",
    ],
  },
  "spider-man-no-way-home": {
    short: "With his identity exposed, Peter asks Doctor Strange for help, and a broken spell pulls in villains and Spider-Men from other universes.",
    full: [
      "With the world knowing he is Spider-Man, Peter asks Doctor Strange to make everyone forget. Peter keeps interrupting the spell, and it breaks open the multiverse.",
      "People from other universes who know Peter Parker arrive: Doc Ock, Green Goblin, Electro, Sandman and the Lizard. Peter tries to cure them. The Green Goblin kills Aunt May.",
      "Two other Spider-Men, played by Tobey Maguire and Andrew Garfield, arrive to help. To close the multiverse, Peter asks Strange to make everyone forget Peter Parker. He ends up alone, sewing a new suit.",
    ],
  },
  "doctor-strange-multiverse-of-madness": {
    short: "Strange protects a girl who can travel between universes from the Scarlet Witch, who wants her power.",
    full: [
      "America Chavez can travel between universes but can't control it. Creatures hunt her. Strange learns that Wanda Maximoff, now the Scarlet Witch and corrupted by the Darkhold, wants America's power to reach a universe where her sons are alive.",
      "Strange and America escape to Earth-838 and meet the Illuminati, which includes Professor X, Reed Richards and Captain Carter. Wanda kills them. Strange visits a dead universe destroyed by an incursion.",
      "America unlocks her power and shows Wanda what she has become. Wanda destroys the Darkhold and Mount Wundagore, which falls on her. In the mid-credits scene, Clea recruits Strange to stop an incursion.",
    ],
  },
  "thor-love-and-thunder": {
    short: "Thor teams up with Valkyrie, Korg and Jane Foster, now the Mighty Thor, to stop Gorr the God Butcher.",
    full: [
      "After his child dies, Gorr gets the Necrosword and starts killing gods. He kidnaps Asgard's children.",
      "Jane Foster, dying of cancer, is chosen by the remade Mjolnir. Thor, Jane, Valkyrie and Korg ask Zeus for help and fight Gorr in the Shadow Realm.",
      "Gorr reaches Eternity, which will grant a single wish. Jane gives her life to stop him. Gorr wishes his daughter back. Thor raises the girl.",
    ],
  },
  "black-panther-wakanda-forever": {
    short: "Mourning T'Challa, Wakanda faces a new threat: Namor, king of the hidden underwater nation of Talokan.",
    full: [
      "King T'Challa has died. Queen Ramonda leads a grieving Wakanda while the world wants vibranium. Namor, ruler of the hidden underwater kingdom of Talokan, demands Wakanda hand over the young scientist who built a vibranium detector, Riri Williams.",
      "Shuri and Okoye bring Riri to safety, but Namor attacks Wakanda and Ramonda dies.",
      "Shuri recreates the heart-shaped herb and becomes the new Black Panther. She defeats Namor but spares him. In the mid-credits scene, she learns T'Challa had a son with Nakia.",
    ],
  },
  "ant-man-and-the-wasp-quantumania": {
    short: "Scott Lang and his family are pulled into the Quantum Realm and meet Kang the Conqueror.",
    full: [
      "Cassie Lang builds a device to send signals into the Quantum Realm. It pulls Scott, Hope, Cassie, Hank and Janet inside.",
      "Janet reveals she trapped a man there: Kang the Conqueror, an exiled variant who wants to use Hank's technology to escape. Kang controls the Quantum Realm.",
      "Scott fights Kang and the family escapes. In the mid-credits scene, the Council of Kangs meets. In the post-credits scene, Loki and Mobius watch another Kang variant, Victor Timely.",
    ],
  },
  "guardians-of-the-galaxy-vol-3": {
    short: "To save a dying Rocket, the Guardians take on the High Evolutionary, the man who created him.",
    full: [
      "Adam Warlock attacks Knowhere, and Rocket is badly hurt. A kill switch in his body stops the Guardians from saving him.",
      "To find the switch's code, the Guardians infiltrate the company of the High Evolutionary, who created Rocket while trying to build a perfect species.",
      "The team saves the creatures on the High Evolutionary's ship and Rocket survives. The Guardians go their separate ways. Rocket leads a new team.",
    ],
  },
  "the-marvels": {
    short: "Carol Danvers, Monica Rambeau and Kamala Khan swap places every time they use their powers, and must stop a Kree leader tearing holes in space.",
    full: [
      "Dar-Benn, leader of the Kree, uses a Quantum Band to rip open jump points in space. Every time Carol Danvers, Monica Rambeau and Kamala Khan use their light-based powers, they swap places with each other.",
      "The three learn to fight as a team while Dar-Benn drains other worlds' resources to restore the Kree homeworld.",
      "Monica closes a tear in space and becomes trapped on the other side, in another universe. In the mid-credits scene, she wakes up there and meets Binary and Hank McCoy, the Beast.",
    ],
  },
  "deadpool-and-wolverine": {
    short: "When the TVA tells Deadpool his universe is dying, he recruits a Wolverine variant to save it.",
    full: [
      "The TVA's Mr. Paradox tells Wade Wilson his universe, Earth-10005, is dying because its anchor being, Logan, is dead. Paradox plans to destroy it faster.",
      "Wade finds a different Wolverine, one who failed his world. They are dumped in the Void, ruled by Cassandra Nova, and meet other forgotten heroes.",
      "Wade and Logan return and stop Paradox's machine, saving Earth-10005. Logan stays and becomes part of Wade's world.",
    ],
  },
  "captain-america-brave-new-world": {
    short: "Sam Wilson's first mission as Captain America drags him into a plot against President Thaddeus Ross.",
    full: [
      "Thaddeus Ross is now President. Sam Wilson, the new Captain America, is pulled into an international incident at the White House, where Isaiah Bradley is framed.",
      "Sam and his new partner, Joaquin Torres, the new Falcon, investigate. They find Samuel Sterns, The Leader, controlling events.",
      "Ross transforms into the Red Hulk. Sam talks him down. Ross steps down and goes to the Raft prison. In the mid-credits scene, Samuel Sterns warns Sam that there are other Earths out there.",
    ],
  },
  thunderbolts: {
    short: "A group of misfits caught in a trap set by Valentina Allegra de Fontaine must work together to face Bob, a man with unstable power.",
    full: [
      "Yelena Belova, John Walker, Ghost and Taskmaster are sent to the same vault by Valentina, who wants them to kill each other. They meet a confused man called Bob.",
      "Bob is the result of Valentina's experiment to create a super-powered protector, the Sentry. He also carries a dark side, the Void, which turns people into shadows.",
      "The team, joined by Bucky and Red Guardian, reach Bob in the darkness. Valentina presents them to the world as “the New Avengers.” In the post-credits scene, the team detects a spacecraft entering Earth's atmosphere from another dimension.",
    ],
  },
  "the-fantastic-four-first-steps": {
    short: "On Earth-828, Reed, Sue, Johnny and Ben must protect their world and their newborn son from Galactus.",
    full: [
      "The Fantastic Four protect a 1960s-style retro-futurist New York on Earth-828. Sue is pregnant when the Silver Surfer arrives to announce that the world-devourer Galactus is coming.",
      "Galactus offers to spare Earth if they hand over Franklin, the baby. They refuse.",
      "The family and the people of their world fight Galactus, and Sue pushes him into a portal. In the mid-credits scene, four years later, a masked figure in green sits with Franklin.",
    ],
  },
  "spider-man-brand-new-day": {
    short: "Four years after No Way Home, Peter Parker lives alone in a New York that has forgotten him.",
    full: [
      "From the official synopsis: it's a brand new day for Peter Parker. Four years after he made the world forget him, Peter lives quietly and alone in New York.",
      "The synopsis teases a threat no one can see, and a change for Peter that he may not have the power to control. (Paraphrased from the official synopsis.)",
      "The December 2026 re-release adds new post-credits scenes. See Doom's Trail.",
    ],
    official: { ref: "Sony Pictures / Marvel Studios official synopsis (as published)" },
    recap: {
      text: [
        "Peter is under strain. No one remembers him, MJ and Ned are moving on without him, and his powers start behaving unpredictably. He clashes with Frank Castle, the Punisher.",
        "A powerful young woman, Jean Grey (Sadie Sink), attacks Damage Control. Damage Control's Bill Metzger (Tramell Tillman) had held her for experiments that killed her sister, Sara. Jean can take control of other people, and at one point she takes over MJ. Bruce Banner is drawn in, and the Hulk is unleashed. MJ finds a note from Peter but still doesn't remember him.",
        "At a Damage Control facility, Jean's power grows out of control. Instead of fighting her, Peter opens his mind to her, and they share a memory of Aunt May. A bullet from Frank, meant for Jean, hits Peter. Jean keeps him alive, and Frank gets him to a hospital. Jean leaves New York on a bus.",
        "MJ's memories are not restored. Peter walks up to Ned without his mask, and a handshake turns into their old secret handshake.",
        "After the credits (original July release): Ned's Spider-Man tracker zooms out into space, glitches, and reads “Location found,” followed by “Spider-Man will return.”",
      ],
      sources: [
        { ref: "Screen Rant", url: "https://screenrant.com/spider-man-brand-new-day-ending-explained/" },
        { ref: "JustWatch", url: "https://guides.justwatch.com/us/spiderman-brand-new-day-ending-explained" },
        { ref: "Yahoo Entertainment", url: "https://www.yahoo.com/entertainment/movies/articles/spider-man-brand-day-ending-101851442.html" },
      ],
    },
  },
  "avengers-doomsday": {
    short: "As the multiverse collapses, heroes from three universes come together to face Doctor Doom.",
    full: [
      "From the official synopsis: beloved heroes from three distinct universes are set on a deadly collision course, facing an existential threat unlike anything they have ever encountered. (Paraphrased from Disney’s synopsis.)",
      "The full plot is below, and our spoiler file covers who dies, the worlds that are lost and the credits scenes.",
    ],
    official: { ref: "Disney — Avengers: Doomsday official synopsis", url: "https://movies.disney.com/avengers-doomsday" },
    recap: {
      text: [
        "Doctor Doom wins. As the last universes collide, he reshapes what is left into a new world and rules it as God Emperor.",
        "Thor faces Doom and is killed after hesitating at the sight of Doom’s face, which is Tony Stark’s.",
        "Doom sacrifices James, Steve and Peggy’s son, in his ritual, and Steve ends the film as his prisoner.",
        "In the final scene before the credits, a Stark Solutions pod crash-lands on Doom’s new world, carrying a variant of Tony Stark played by Robert Downey Jr.",
      ],
      sources: [
        { ref: "Tom’s Guide", url: "https://www.tomsguide.com/entertainment/movies/avengers-doomsday-ending-and-post-credits-scene-explained-what-it-means-for-secret-wars" },
        { ref: "Screen Rant", url: "https://screenrant.com/avengers-doomsday-ending-explained/" },
        { ref: "Looper", url: "https://www.looper.com/2346605/avengers-doomsday-post-credits-scenes-explained-breakdown/" },
        { ref: "9to5Marvel", url: "https://www.9to5marvel.com/avengers-doomsday-post-credits-scenes-explained/" },
      ],
    },
  },
  "avengers-endgame-encore": {
    short: "Avengers: Endgame back in theaters, with new scenes that lead into Avengers: Doomsday.",
    full: [
      "The full Avengers: Endgame, re-released in theaters on September 25, 2026 with new footage.",
      "New scenes show Loki arriving at Peggy Carter's door; Doctor Doom coming for Bruce Banner; the TVA watching two Earths open fire on each other; and Doom at the forge. Full details are in Doom's Trail.",
    ],
    official: { ref: "Disney — Avengers: Endgame Encore", url: "https://movies.disney.com/avengers-endgame" },
  },
};
