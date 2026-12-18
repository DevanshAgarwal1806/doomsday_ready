/** accent: the green "start here" link. spoiler: the red spoiler link. drawerOnly: not in the desktop bar (no room). */
export const links: { href: string; label: string; sub: string; accent?: boolean; spoiler?: boolean; drawerOnly?: boolean }[] = [
  { href: "/new-here", label: "New here?", sub: "The whole story so far in 10 minutes", accent: true },
  { href: "/doomsday", label: "Seen it?", sub: "Spoilers: the ending, deaths and credits scenes", spoiler: true },
  { href: "/multiverse", label: "Multiverse", sub: "The Earths named on screen" },
  { href: "/characters", label: "Characters", sub: "Who you need to know" },
  { href: "/watch", label: "Watch lists", sub: "Tick off the official 15 and more" },
  { href: "/doom", label: "Doom's Trail", sub: "Every Doom sighting so far" },
  { href: "/timeline", label: "Timeline", sub: "Story order and release order" },
  { href: "/library", label: "Library", sub: "Every film, series and special" },
  { href: "/post-credits", label: "Post-credits", sub: "Every mid- and post-credit scene" },
  { href: "/trailers", label: "Trailers", sub: "Official trailers and clips", drawerOnly: true },
  { href: "/release", label: "Release", sub: "Date, rating, cast, tickets" },
];
