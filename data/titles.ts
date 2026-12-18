import type { Title } from "./types";

/**
 * Library scope (user decision): Marvel Studios films + live-action Disney+ series/specials,
 * Fox X-Men films, Sony's Raimi & Webb Spider-Man films, Netflix Defenders series.
 * Excluded: animated titles, ABC/Hulu/Freeform shows (Agents of S.H.I.E.L.D. etc.), Sony's Venom-verse.
 * `story` = in-universe order (approximate for overlapping titles; Netflix shows placed by setting).
 */
const t = (x: Title) => x;

export const titles: Title[] = [
  // ── Marvel Studios films ──
  t({ slug: "iron-man", title: "Iron Man", year: 2008, released: "2008-05-02", kind: "film", franchise: "mcu", phase: 1, earth: "616", story: 30, relevance: 1, tmdb: { type: "movie", query: "Iron Man", year: 2008 } }),
  t({ slug: "the-incredible-hulk", title: "The Incredible Hulk", year: 2008, released: "2008-06-13", kind: "film", franchise: "mcu", phase: 1, earth: "616", story: 50, relevance: 1, tmdb: { type: "movie", query: "The Incredible Hulk", year: 2008 } }),
  t({ slug: "iron-man-2", title: "Iron Man 2", year: 2010, released: "2010-05-07", kind: "film", franchise: "mcu", phase: 1, earth: "616", story: 40, relevance: 1, tmdb: { type: "movie", query: "Iron Man 2", year: 2010 } }),
  t({ slug: "thor", title: "Thor", year: 2011, released: "2011-05-06", kind: "film", franchise: "mcu", phase: 1, earth: "616", story: 60, relevance: 1, tmdb: { type: "movie", query: "Thor", year: 2011 } }),
  t({ slug: "captain-america-the-first-avenger", title: "Captain America: The First Avenger", year: 2011, released: "2011-07-22", kind: "film", franchise: "mcu", phase: 1, earth: "616", story: 10, relevance: 3, tmdb: { type: "movie", query: "Captain America: The First Avenger", year: 2011 } }),
  t({ slug: "the-avengers", title: "The Avengers", year: 2012, released: "2012-05-04", kind: "film", franchise: "mcu", phase: 1, earth: "616", story: 70, relevance: 3, tmdb: { type: "movie", query: "The Avengers", year: 2012 } }),
  t({ slug: "iron-man-3", title: "Iron Man 3", year: 2013, released: "2013-05-03", kind: "film", franchise: "mcu", phase: 2, earth: "616", story: 90, relevance: 1, tmdb: { type: "movie", query: "Iron Man 3", year: 2013 } }),
  t({ slug: "thor-the-dark-world", title: "Thor: The Dark World", year: 2013, released: "2013-11-08", kind: "film", franchise: "mcu", phase: 2, earth: "616", story: 80, relevance: 1, tmdb: { type: "movie", query: "Thor: The Dark World", year: 2013 } }),
  t({ slug: "captain-america-the-winter-soldier", title: "Captain America: The Winter Soldier", year: 2014, released: "2014-04-04", kind: "film", franchise: "mcu", phase: 2, earth: "616", story: 100, relevance: 2, tmdb: { type: "movie", query: "Captain America: The Winter Soldier", year: 2014 } }),
  t({ slug: "guardians-of-the-galaxy", title: "Guardians of the Galaxy", year: 2014, released: "2014-08-01", kind: "film", franchise: "mcu", phase: 2, earth: "616", story: 110, relevance: 1, tmdb: { type: "movie", query: "Guardians of the Galaxy", year: 2014 } }),
  t({ slug: "avengers-age-of-ultron", title: "Avengers: Age of Ultron", year: 2015, released: "2015-05-01", kind: "film", franchise: "mcu", phase: 2, earth: "616", story: 130, relevance: 2, tmdb: { type: "movie", query: "Avengers: Age of Ultron", year: 2015 } }),
  t({ slug: "ant-man", title: "Ant-Man", year: 2015, released: "2015-07-17", kind: "film", franchise: "mcu", phase: 2, earth: "616", story: 140, relevance: 1, tmdb: { type: "movie", query: "Ant-Man", year: 2015 } }),
  t({ slug: "captain-america-civil-war", title: "Captain America: Civil War", year: 2016, released: "2016-05-06", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 150, relevance: 2, tmdb: { type: "movie", query: "Captain America: Civil War", year: 2016 } }),
  t({ slug: "doctor-strange", title: "Doctor Strange", year: 2016, released: "2016-11-04", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 190, relevance: 1, tmdb: { type: "movie", query: "Doctor Strange", year: 2016 } }),
  t({ slug: "guardians-of-the-galaxy-vol-2", title: "Guardians of the Galaxy Vol. 2", year: 2017, released: "2017-05-05", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 115, relevance: 1, tmdb: { type: "movie", query: "Guardians of the Galaxy Vol. 2", year: 2017 } }),
  t({ slug: "spider-man-homecoming", title: "Spider-Man: Homecoming", year: 2017, released: "2017-07-07", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 180, relevance: 1, tmdb: { type: "movie", query: "Spider-Man: Homecoming", year: 2017 } }),
  t({ slug: "thor-ragnarok", title: "Thor: Ragnarok", year: 2017, released: "2017-11-03", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 200, relevance: 2, tmdb: { type: "movie", query: "Thor: Ragnarok", year: 2017 } }),
  t({ slug: "black-panther", title: "Black Panther", year: 2018, released: "2018-02-16", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 170, relevance: 2, tmdb: { type: "movie", query: "Black Panther", year: 2018 } }),
  t({ slug: "avengers-infinity-war", title: "Avengers: Infinity War", year: 2018, released: "2018-04-27", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 220, relevance: 3, tmdb: { type: "movie", query: "Avengers: Infinity War", year: 2018 } }),
  t({ slug: "ant-man-and-the-wasp", title: "Ant-Man and the Wasp", year: 2018, released: "2018-07-06", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 210, relevance: 1, tmdb: { type: "movie", query: "Ant-Man and the Wasp", year: 2018 } }),
  t({ slug: "captain-marvel", title: "Captain Marvel", year: 2019, released: "2019-03-08", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 20, relevance: 1, tmdb: { type: "movie", query: "Captain Marvel", year: 2019 } }),
  t({ slug: "avengers-endgame", title: "Avengers: Endgame", year: 2019, released: "2019-04-26", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 230, relevance: 3, tmdb: { type: "movie", query: "Avengers: Endgame", year: 2019 } }),
  t({ slug: "spider-man-far-from-home", title: "Spider-Man: Far From Home", year: 2019, released: "2019-07-02", kind: "film", franchise: "mcu", phase: 3, earth: "616", story: 280, relevance: 1, tmdb: { type: "movie", query: "Spider-Man: Far From Home", year: 2019 } }),
  t({ slug: "black-widow", title: "Black Widow", year: 2021, released: "2021-07-09", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 160, relevance: 2, tmdb: { type: "movie", query: "Black Widow", year: 2021 } }),
  t({ slug: "shang-chi", title: "Shang-Chi and the Legend of the Ten Rings", year: 2021, released: "2021-09-03", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 290, relevance: 3, tmdb: { type: "movie", query: "Shang-Chi and the Legend of the Ten Rings", year: 2021 } }),
  t({ slug: "eternals", title: "Eternals", year: 2021, released: "2021-11-05", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 300, relevance: 1, tmdb: { type: "movie", query: "Eternals", year: 2021 } }),
  t({ slug: "spider-man-no-way-home", title: "Spider-Man: No Way Home", year: 2021, released: "2021-12-17", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 320, relevance: 3, tmdb: { type: "movie", query: "Spider-Man: No Way Home", year: 2021 } }),
  t({ slug: "doctor-strange-multiverse-of-madness", title: "Doctor Strange in the Multiverse of Madness", year: 2022, released: "2022-05-06", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 340, relevance: 3, tmdb: { type: "movie", query: "Doctor Strange in the Multiverse of Madness", year: 2022 } }),
  t({ slug: "thor-love-and-thunder", title: "Thor: Love and Thunder", year: 2022, released: "2022-07-08", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 360, relevance: 1, tmdb: { type: "movie", query: "Thor: Love and Thunder", year: 2022 } }),
  t({ slug: "black-panther-wakanda-forever", title: "Black Panther: Wakanda Forever", year: 2022, released: "2022-11-11", kind: "film", franchise: "mcu", phase: 4, earth: "616", story: 370, relevance: 3, tmdb: { type: "movie", query: "Black Panther: Wakanda Forever", year: 2022 } }),
  t({ slug: "ant-man-and-the-wasp-quantumania", title: "Ant-Man and the Wasp: Quantumania", year: 2023, released: "2023-02-17", kind: "film", franchise: "mcu", phase: 5, earth: "616", story: 400, relevance: 1, tmdb: { type: "movie", query: "Ant-Man and the Wasp: Quantumania", year: 2023 } }),
  t({ slug: "guardians-of-the-galaxy-vol-3", title: "Guardians of the Galaxy Vol. 3", year: 2023, released: "2023-05-05", kind: "film", franchise: "mcu", phase: 5, earth: "616", story: 390, relevance: 1, tmdb: { type: "movie", query: "Guardians of the Galaxy Vol. 3", year: 2023 } }),
  t({ slug: "the-marvels", title: "The Marvels", year: 2023, released: "2023-11-10", kind: "film", franchise: "mcu", phase: 5, earth: "616", story: 410, relevance: 2, tmdb: { type: "movie", query: "The Marvels", year: 2023 } }),
  t({ slug: "deadpool-and-wolverine", title: "Deadpool & Wolverine", year: 2024, released: "2024-07-26", kind: "film", franchise: "mcu", phase: 5, earth: "10005", story: 1110, relevance: 3, tmdb: { type: "movie", query: "Deadpool & Wolverine", year: 2024 } }),
  t({ slug: "captain-america-brave-new-world", title: "Captain America: Brave New World", year: 2025, released: "2025-02-14", kind: "film", franchise: "mcu", phase: 5, earth: "616", story: 450, relevance: 3, tmdb: { type: "movie", query: "Captain America: Brave New World", year: 2025 } }),
  t({ slug: "thunderbolts", title: "Thunderbolts*", year: 2025, released: "2025-05-02", kind: "film", franchise: "mcu", phase: 5, earth: "616", story: 470, relevance: 3, tmdb: { type: "movie", query: "Thunderbolts*", year: 2025 } }),
  t({ slug: "the-fantastic-four-first-steps", title: "The Fantastic Four: First Steps", year: 2025, released: "2025-07-25", kind: "film", franchise: "mcu", phase: 6, earth: "828", story: 480, relevance: 3, tmdb: { type: "movie", query: "The Fantastic Four: First Steps", year: 2025 } }),
  t({ slug: "spider-man-brand-new-day", title: "Spider-Man: Brand New Day", year: 2026, released: "2026-07-31", kind: "film", franchise: "mcu", phase: 6, earth: "616", story: 500, relevance: 3, tmdb: { type: "movie", query: "Spider-Man: Brand New Day", year: 2026 }, note: "Includes the December 2026 re-release scenes" }),
  t({ slug: "avengers-endgame-encore", title: "Avengers: Endgame Encore", year: 2026, released: "2026-09-25", kind: "re-release", franchise: "mcu", phase: 6, earth: "616", story: 235, relevance: 3, tmdb: { type: "movie", query: "Avengers: Endgame", year: 2019 }, note: "Theatrical re-release of Endgame with new footage" }),

  // ── Marvel Studios live-action series & specials (Disney+) ──
  t({ slug: "wandavision", title: "WandaVision", year: 2021, released: "2021-01-15", kind: "series", franchise: "mcu", phase: 4, earth: "616", story: 240, relevance: 2, tmdb: { type: "tv", query: "WandaVision", year: 2021 } }),
  t({ slug: "the-falcon-and-the-winter-soldier", title: "The Falcon and the Winter Soldier", year: 2021, released: "2021-03-19", kind: "series", franchise: "mcu", phase: 4, earth: "616", story: 250, relevance: 2, tmdb: { type: "tv", query: "The Falcon and the Winter Soldier", year: 2021 } }),
  t({ slug: "loki", title: "Loki", year: 2021, released: "2021-06-09", kind: "series", franchise: "mcu", phase: 4, earth: "tva", story: 260, relevance: 3, tmdb: { type: "tv", query: "Loki", year: 2021 }, note: "Seasons 1–2" }),
  t({ slug: "hawkeye", title: "Hawkeye", year: 2021, released: "2021-11-24", kind: "series", franchise: "mcu", phase: 4, earth: "616", story: 330, relevance: 1, tmdb: { type: "tv", query: "Hawkeye", year: 2021 } }),
  t({ slug: "moon-knight", title: "Moon Knight", year: 2022, released: "2022-03-30", kind: "series", franchise: "mcu", phase: 4, earth: "616", story: 350, relevance: 1, tmdb: { type: "tv", query: "Moon Knight", year: 2022 } }),
  t({ slug: "ms-marvel", title: "Ms. Marvel", year: 2022, released: "2022-06-08", kind: "series", franchise: "mcu", phase: 4, earth: "616", story: 355, relevance: 1, tmdb: { type: "tv", query: "Ms. Marvel", year: 2022 } }),
  t({ slug: "she-hulk", title: "She-Hulk: Attorney at Law", year: 2022, released: "2022-08-18", kind: "series", franchise: "mcu", phase: 4, earth: "616", story: 365, relevance: 1, tmdb: { type: "tv", query: "She-Hulk: Attorney at Law", year: 2022 } }),
  t({ slug: "werewolf-by-night", title: "Werewolf by Night", year: 2022, released: "2022-10-07", kind: "special", franchise: "mcu", phase: 4, earth: "616", story: 368, relevance: 1, tmdb: { type: "movie", query: "Werewolf by Night", year: 2022 } }),
  t({ slug: "guardians-holiday-special", title: "The Guardians of the Galaxy Holiday Special", year: 2022, released: "2022-11-25", kind: "special", franchise: "mcu", phase: 4, earth: "616", story: 385, relevance: 1, tmdb: { type: "movie", query: "The Guardians of the Galaxy Holiday Special", year: 2022 } }),
  t({ slug: "secret-invasion", title: "Secret Invasion", year: 2023, released: "2023-06-21", kind: "series", franchise: "mcu", phase: 5, earth: "616", story: 395, relevance: 1, tmdb: { type: "tv", query: "Secret Invasion", year: 2023 } }),
  t({ slug: "echo", title: "Echo", year: 2024, released: "2024-01-09", kind: "series", franchise: "mcu", phase: 5, earth: "616", story: 405, relevance: 1, tmdb: { type: "tv", query: "Echo", year: 2024 } }),
  t({ slug: "agatha-all-along", title: "Agatha All Along", year: 2024, released: "2024-09-18", kind: "series", franchise: "mcu", phase: 5, earth: "616", story: 420, relevance: 2, tmdb: { type: "tv", query: "Agatha All Along", year: 2024 } }),
  t({ slug: "daredevil-born-again", title: "Daredevil: Born Again", year: 2025, released: "2025-03-04", kind: "series", franchise: "mcu", phase: 5, earth: "616", story: 440, relevance: 1, tmdb: { type: "tv", query: "Daredevil: Born Again", year: 2025 }, note: "Seasons 1–2" }),
  t({ slug: "ironheart", title: "Ironheart", year: 2025, released: "2025-06-24", kind: "series", franchise: "mcu", phase: 5, earth: "616", story: 460, relevance: 1, tmdb: { type: "tv", query: "Ironheart", year: 2025 } }),
  t({ slug: "wonder-man", title: "Wonder Man", year: 2026, released: "2026-01-27", kind: "series", franchise: "mcu", phase: 6, earth: "616", story: 485, relevance: 1, tmdb: { type: "tv", query: "Wonder Man", year: 2026 } }),
  t({ slug: "the-punisher-one-last-kill", title: "The Punisher: One Last Kill", year: 2026, released: "2026-05-12", kind: "special", franchise: "mcu", phase: 6, earth: "616", story: 490, relevance: 1, tmdb: { type: "movie", query: "The Punisher: One Last Kill", year: 2026 } }),
  t({ slug: "visionquest", title: "VisionQuest", year: 2026, released: "2026-10-13", kind: "series", franchise: "mcu", phase: 6, earth: "616", story: 510, relevance: 3, tmdb: { type: "tv", query: "VisionQuest", year: 2026 } }),
  t({ slug: "avengers-doomsday", title: "Avengers: Doomsday", year: 2026, released: "2026-12-18", kind: "film", franchise: "mcu", phase: 6, earth: "828", story: 520, relevance: 3, tmdb: { type: "movie", query: "Avengers: Doomsday", year: 2026, id: 1003596 } }),

  // ── Netflix Defenders series ──
  t({ slug: "daredevil", title: "Daredevil", year: 2015, released: "2015-04-10", kind: "series", franchise: "netflix", earth: "616", story: 135, relevance: 1, tmdb: { type: "tv", query: "Marvel's Daredevil", year: 2015 }, note: "Seasons 1–3" }),
  t({ slug: "jessica-jones", title: "Jessica Jones", year: 2015, released: "2015-11-20", kind: "series", franchise: "netflix", earth: "616", story: 136, relevance: 1, tmdb: { type: "tv", query: "Marvel's Jessica Jones", year: 2015 }, note: "Seasons 1–3" }),
  t({ slug: "luke-cage", title: "Luke Cage", year: 2016, released: "2016-09-30", kind: "series", franchise: "netflix", earth: "616", story: 155, relevance: 1, tmdb: { type: "tv", query: "Marvel's Luke Cage", year: 2016 }, note: "Seasons 1–2" }),
  t({ slug: "iron-fist", title: "Iron Fist", year: 2017, released: "2017-03-17", kind: "series", franchise: "netflix", earth: "616", story: 156, relevance: 1, tmdb: { type: "tv", query: "Marvel's Iron Fist", year: 2017 }, note: "Seasons 1–2" }),
  t({ slug: "the-defenders", title: "The Defenders", year: 2017, released: "2017-08-18", kind: "series", franchise: "netflix", earth: "616", story: 157, relevance: 1, tmdb: { type: "tv", query: "Marvel's The Defenders", year: 2017 } }),
  t({ slug: "the-punisher", title: "The Punisher", year: 2017, released: "2017-11-17", kind: "series", franchise: "netflix", earth: "616", story: 158, relevance: 1, tmdb: { type: "tv", query: "Marvel's The Punisher", year: 2017 }, note: "Seasons 1–2" }),

  // ── 20th Century Fox X-Men films ──
  t({ slug: "x-men", title: "X-Men", year: 2000, released: "2000-07-14", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1030, relevance: 3, tmdb: { type: "movie", query: "X-Men", year: 2000 } }),
  t({ slug: "x2", title: "X2", year: 2003, released: "2003-05-02", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1040, relevance: 3, tmdb: { type: "movie", query: "X2", year: 2003 } }),
  t({ slug: "x-men-the-last-stand", title: "X-Men: The Last Stand", year: 2006, released: "2006-05-26", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1050, relevance: 2, tmdb: { type: "movie", query: "X-Men: The Last Stand", year: 2006 } }),
  t({ slug: "x-men-origins-wolverine", title: "X-Men Origins: Wolverine", year: 2009, released: "2009-05-01", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1020, relevance: 1, tmdb: { type: "movie", query: "X-Men Origins: Wolverine", year: 2009 } }),
  t({ slug: "x-men-first-class", title: "X-Men: First Class", year: 2011, released: "2011-06-03", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1010, relevance: 2, tmdb: { type: "movie", query: "X-Men: First Class", year: 2011 } }),
  t({ slug: "the-wolverine", title: "The Wolverine", year: 2013, released: "2013-07-26", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1055, relevance: 1, tmdb: { type: "movie", query: "The Wolverine", year: 2013 } }),
  t({ slug: "x-men-days-of-future-past", title: "X-Men: Days of Future Past", year: 2014, released: "2014-05-23", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1060, relevance: 2, tmdb: { type: "movie", query: "X-Men: Days of Future Past", year: 2014 } }),
  t({ slug: "deadpool", title: "Deadpool", year: 2016, released: "2016-02-12", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1080, relevance: 2, tmdb: { type: "movie", query: "Deadpool", year: 2016 } }),
  t({ slug: "x-men-apocalypse", title: "X-Men: Apocalypse", year: 2016, released: "2016-05-27", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1065, relevance: 1, tmdb: { type: "movie", query: "X-Men: Apocalypse", year: 2016 } }),
  t({ slug: "logan", title: "Logan", year: 2017, released: "2017-03-03", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1100, relevance: 2, tmdb: { type: "movie", query: "Logan", year: 2017 } }),
  t({ slug: "deadpool-2", title: "Deadpool 2", year: 2018, released: "2018-05-18", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1090, relevance: 1, tmdb: { type: "movie", query: "Deadpool 2", year: 2018 } }),
  t({ slug: "dark-phoenix", title: "Dark Phoenix", year: 2019, released: "2019-06-07", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1070, relevance: 1, tmdb: { type: "movie", query: "Dark Phoenix", year: 2019 } }),
  t({ slug: "the-new-mutants", title: "The New Mutants", year: 2020, released: "2020-08-28", kind: "film", franchise: "fox-xmen", earth: "10005", story: 1075, relevance: 1, tmdb: { type: "movie", query: "The New Mutants", year: 2020 } }),

  // ── Sony Spider-Man films (Raimi & Webb) ──
  t({ slug: "spider-man-2002", title: "Spider-Man", year: 2002, released: "2002-05-03", kind: "film", franchise: "sony-spiderman", earth: "raimi", story: 2010, relevance: 2, tmdb: { type: "movie", query: "Spider-Man", year: 2002 } }),
  t({ slug: "spider-man-2", title: "Spider-Man 2", year: 2004, released: "2004-06-30", kind: "film", franchise: "sony-spiderman", earth: "raimi", story: 2020, relevance: 1, tmdb: { type: "movie", query: "Spider-Man 2", year: 2004 } }),
  t({ slug: "spider-man-3", title: "Spider-Man 3", year: 2007, released: "2007-05-04", kind: "film", franchise: "sony-spiderman", earth: "raimi", story: 2030, relevance: 1, tmdb: { type: "movie", query: "Spider-Man 3", year: 2007 } }),
  t({ slug: "the-amazing-spider-man", title: "The Amazing Spider-Man", year: 2012, released: "2012-07-03", kind: "film", franchise: "sony-spiderman", earth: "webb", story: 3010, relevance: 1, tmdb: { type: "movie", query: "The Amazing Spider-Man", year: 2012 } }),
  t({ slug: "the-amazing-spider-man-2", title: "The Amazing Spider-Man 2", year: 2014, released: "2014-05-02", kind: "film", franchise: "sony-spiderman", earth: "webb", story: 3020, relevance: 1, tmdb: { type: "movie", query: "The Amazing Spider-Man 2", year: 2014 } }),
];

export const bySlug = Object.fromEntries(titles.map((x) => [x.slug, x])) as Record<string, Title>;

export const franchiseLabel: Record<Title["franchise"], string> = {
  mcu: "Marvel Studios",
  "fox-xmen": "X-Men (Fox)",
  "sony-spiderman": "Spider-Man (Sony)",
  netflix: "Defenders (Netflix)",
};

export const kindLabel: Record<Title["kind"], string> = {
  film: "Film",
  series: "Series",
  special: "Special",
  "re-release": "Re-release",
};
