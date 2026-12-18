import type { MetadataRoute } from "next";
import { titles } from "@/data/titles";
import { characters } from "@/data/characters";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Every page on the site, so search engines can find all of them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const top: [string, number][] = [
    ["", 1], ["/doomsday", 0.9], ["/new-here", 0.9], ["/watch", 0.9], ["/multiverse", 0.8], ["/characters", 0.8], ["/doom", 0.8],
    ["/timeline", 0.7], ["/library", 0.8], ["/post-credits", 0.7], ["/trailers", 0.6], ["/release", 0.7], ["/about", 0.3],
  ];
  return [
    ...top.map(([p, priority]) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority })),
    ...titles.map((t) => ({ url: `${SITE_URL}/library/${t.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...characters.map((c) => ({ url: `${SITE_URL}/characters/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
