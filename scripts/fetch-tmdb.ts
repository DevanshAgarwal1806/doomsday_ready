/* eslint-disable @typescript-eslint/no-explicit-any -- offline script reading raw TMDB/YouTube JSON */
/**
 * Pulls posters, backdrops, runtimes and credited cast from TMDB for every title,
 * and writes data/tmdb.json. Run with:  npx tsx scripts/fetch-tmdb.ts
 * To refresh some titles only (keeping the rest):  npx tsx scripts/fetch-tmdb.ts --only slug,slug
 * Needs TMDB_READ_TOKEN in .env.local (never committed).
 * This product uses the TMDB API but is not endorsed or certified by TMDB.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { titles } from "../data/titles";

function token(): string {
  if (process.env.TMDB_READ_TOKEN) return process.env.TMDB_READ_TOKEN;
  if (!existsSync(".env.local")) throw new Error("Missing .env.local with TMDB_READ_TOKEN");
  const line = readFileSync(".env.local", "utf8").split(/\r?\n/).find((l) => l.startsWith("TMDB_READ_TOKEN="));
  if (!line) throw new Error("TMDB_READ_TOKEN not found in .env.local");
  return line.slice("TMDB_READ_TOKEN=".length).trim();
}

const TOKEN = token();
const API = "https://api.themoviedb.org/3";

async function get<T = any>(path: string, params: Record<string, string | number | undefined> = {}): Promise<T> {
  const url = new URL(API + path);
  for (const [k, v] of Object.entries(params)) if (v !== undefined) url.searchParams.set(k, String(v));
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}`, accept: "application/json" } });
    if (res.status === 429) { await new Promise((r) => setTimeout(r, 1500 * (attempt + 1))); continue; }
    if (!res.ok) throw new Error(`${res.status} ${url.pathname}`);
    return res.json() as Promise<T>;
  }
  throw new Error(`Rate limited: ${url.pathname}`);
}

const clean = (q: string) => q.replace(/\*/g, "");

async function findId(type: "movie" | "tv", query: string, year?: number): Promise<number | null> {
  const yearKey = type === "movie" ? "primary_release_year" : "first_air_date_year";
  let r = await get(`/search/${type}`, { query: clean(query), [yearKey]: year, include_adult: "false" });
  if (!r.results?.length && year) r = await get(`/search/${type}`, { query: clean(query), include_adult: "false" });
  return r.results?.[0]?.id ?? null;
}

type Cast = { name: string; character: string; profile: string | null };

async function main() {
  const i = process.argv.indexOf("--only");
  const only = i > 0 ? new Set(process.argv[i + 1]?.split(",")) : null;
  const out: Record<string, any> = only ? JSON.parse(readFileSync("data/tmdb.json", "utf8")) : {};
  for (const t of titles.filter((x) => !only || only.has(x.slug))) {
    const id = t.tmdb.id ?? (await findId(t.tmdb.type, t.tmdb.query, t.tmdb.year));
    if (!id) { console.warn(`!! not found: ${t.slug}`); continue; }
    const base = t.tmdb.type;
    const [detail, images, credits] = await Promise.all([
      get(`/${base}/${id}`),
      get(`/${base}/${id}/images`, { include_image_language: "en,null" }),
      get(base === "tv" ? `/tv/${id}/aggregate_credits` : `/movie/${id}/credits`),
    ]);
    const cast: Cast[] = (credits.cast ?? []).slice(0, 12).map((c: any) => ({
      name: c.name,
      character: base === "tv" ? (c.roles?.[0]?.character ?? "") : (c.character ?? ""),
      profile: c.profile_path ?? null,
    }));
    const backdrops = (images.backdrops ?? [])
      .filter((b: any) => !b.iso_639_1)
      .sort((a: any, b: any) => b.vote_average - a.vote_average)
      .slice(0, 4)
      .map((b: any) => b.file_path);
    out[t.slug] = {
      id,
      type: base,
      poster: detail.poster_path ?? null,
      backdrop: backdrops[0] ?? detail.backdrop_path ?? null,
      backdrops,
      runtime: base === "movie" ? detail.runtime ?? null : null,
      seasons: base === "tv" ? detail.number_of_seasons ?? null : null,
      episodes: base === "tv" ? detail.number_of_episodes ?? null : null,
      episodeRuntime: base === "tv" ? (detail.episode_run_time?.[0] ?? null) : null,
      tagline: detail.tagline || null,
      cast,
    };
    console.log(`ok  ${t.slug.padEnd(40)} ${id}  ${out[t.slug].poster ? "poster" : "NO POSTER"}`);
  }

  // Avengers: Doomsday itself (hub page): posters, backdrops, cast
  const DOOMSDAY = 1003596;
  const [dd, ddImg, ddCredits] = await Promise.all([
    get(`/movie/${DOOMSDAY}`),
    get(`/movie/${DOOMSDAY}/images`, { include_image_language: "en,null" }),
    get(`/movie/${DOOMSDAY}/credits`),
  ]);
  out.__doomsday = {
    id: DOOMSDAY,
    poster: dd.poster_path,
    posters: (ddImg.posters ?? []).slice(0, 40).map((p: any) => p.file_path),
    backdrops: (ddImg.backdrops ?? []).slice(0, 30).map((b: any) => b.file_path),
    logos: (ddImg.logos ?? []).slice(0, 5).map((l: any) => l.file_path),
    cast: (ddCredits.cast ?? []).slice(0, 40).map((c: any) => ({ name: c.name, character: c.character, profile: c.profile_path })),
  };

  writeFileSync("data/tmdb.json", JSON.stringify(out, null, 1));
  console.log(`\nWrote data/tmdb.json (${Object.keys(out).length - 1} titles + Doomsday)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
