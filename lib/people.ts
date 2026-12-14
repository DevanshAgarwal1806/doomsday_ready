import raw from "@/data/tmdb.json";

type Cast = { name: string; character: string; profile: string | null };
const all = Object.values(raw as unknown as Record<string, { cast?: Cast[] }>).flatMap((t) => t.cast ?? []);

/** Headshot path for an actor, from any TMDB credit we fetched. */
export function profileFor(actor: string): string | null {
  return all.find((c) => c.name === actor && c.profile)?.profile ?? null;
}
