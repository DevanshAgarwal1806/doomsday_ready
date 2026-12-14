import raw from "@/data/tmdb.json";

export type TmdbCast = { name: string; character: string; profile: string | null };
export type TmdbTitle = {
  id: number;
  type: "movie" | "tv";
  poster: string | null;
  backdrop: string | null;
  backdrops: string[];
  runtime: number | null;
  seasons: number | null;
  episodes: number | null;
  episodeRuntime: number | null;
  tagline: string | null;
  cast: TmdbCast[];
};
export type TmdbDoomsday = {
  id: number;
  poster: string | null;
  posters: string[];
  backdrops: string[];
  logos: string[];
  cast: TmdbCast[];
};

const data = raw as unknown as Record<string, TmdbTitle> & { __doomsday: TmdbDoomsday };

export const tmdb = (slug: string): TmdbTitle | undefined => data[slug];
export const doomsday = data.__doomsday;

type Size = "w92" | "w154" | "w185" | "w342" | "w500" | "w780" | "w1280" | "original" | "h632";
export const img = (path: string | null | undefined, size: Size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

/** Approximate minutes to watch a title (series: episodes × episode runtime, fallback 50 min). */
export function minutesFor(slug: string): number {
  const t = data[slug];
  if (!t) return 120;
  if (t.type === "movie") return t.runtime ?? 120;
  return (t.episodes ?? 8) * (t.episodeRuntime ?? 50);
}

export function runtimeLabel(slug: string): string {
  const t = data[slug];
  if (!t) return "";
  if (t.type === "movie") {
    if (!t.runtime) return "";
    const h = Math.floor(t.runtime / 60), m = t.runtime % 60;
    return h ? `${h}h ${m}m` : `${m}m`;
  }
  const s = t.seasons ? `${t.seasons} season${t.seasons > 1 ? "s" : ""}` : "";
  const e = t.episodes ? `${t.episodes} episodes` : "";
  return [s, e].filter(Boolean).join(" · ");
}

export function hours(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return `${h}h ${m.toString().padStart(2, "0")}m`;
}
