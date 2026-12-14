/* eslint-disable @typescript-eslint/no-explicit-any -- offline script reading raw TMDB/YouTube JSON */
/** Official Doomsday trailers/clips (YouTube keys) via TMDB. Run: npx tsx scripts/fetch-videos.ts */
import { readFileSync, writeFileSync } from "node:fs";
const TOKEN = process.env.TMDB_READ_TOKEN ?? readFileSync(".env.local", "utf8").split(/\r?\n/).find((l) => l.startsWith("TMDB_READ_TOKEN="))!.slice(16).trim();
(async () => {
  const r = await fetch("https://api.themoviedb.org/3/movie/1003596/videos?language=en-US", { headers: { Authorization: `Bearer ${TOKEN}` } });
  const j: any = await r.json();
  const vids = (j.results ?? [])
    .filter((v: any) => v.site === "YouTube" && v.official)
    .map((v: any) => ({ key: v.key, name: v.name, type: v.type, published: v.published_at?.slice(0, 10) }))
    .sort((a: any, b: any) => a.published.localeCompare(b.published));
  writeFileSync("data/videos.json", JSON.stringify(vids, null, 1));
  for (const v of vids) console.log(v.published, v.type.padEnd(14), v.name);
})();
