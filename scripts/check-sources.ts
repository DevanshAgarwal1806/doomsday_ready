/**
 * Build gate: every fact must carry a source, and every cross-reference must resolve.
 * Runs automatically before `npm run build`.
 */
import { titles, bySlug } from "../data/titles";
import { plots } from "../data/plots";
import { doomCases } from "../data/doom";
import { beats } from "../data/story";
import { postCredits } from "../data/postCredits";
import { characters } from "../data/characters";
import { earths } from "../data/earths";
import { lists, recommendedExtras } from "../data/watchlists";
import { facts, synopsis } from "../data/facts";
import type { Source } from "../data/types";
import wikiPlots from "../data/wiki-plots.json";
import wikiChars from "../data/wiki-characters.json";

const errors: string[] = [];
const kinds = new Set(["onscreen", "official", "quote"]);
const src = (where: string, s?: Source) => {
  if (!s || !kinds.has(s.kind) || !s.ref?.trim()) errors.push(`${where}: missing or invalid source`);
  if (s?.kind === "quote" && !s.url) errors.push(`${where}: quotes must link to the original`);
};
const title = (where: string, slug?: string) => { if (slug && !bySlug[slug]) errors.push(`${where}: unknown title "${slug}"`); };

for (const t of titles) {
  const p = plots[t.slug];
  if (!p?.short || !p.full?.length) errors.push(`plot missing: ${t.slug}`);
  if (p?.recap && (p.recap.sources.length < 2 || p.recap.sources.some((s) => !s.url?.startsWith("http"))))
    errors.push(`recap needs 2+ linked sources: ${t.slug}`);
}
for (const k of Object.keys(plots)) title(`plots`, k);
doomCases.forEach((c) => { src(`doom case ${c.no}`, c.source); title(`doom case ${c.no}`, c.titleSlug); });
beats.forEach((b) => { src(`story beat "${b.title}"`, b.source); title(`story beat`, b.slug); });
postCredits.forEach((p, i) => { src(`post-credit #${i} (${p.title})`, p.source); title(`post-credit`, p.title); title(`post-credit payoff`, p.paidOff); });
characters.forEach((c) => { src(`character ${c.slug}`, c.source); c.appearances.forEach((a) => title(`character ${c.slug}`, a)); });
earths.forEach((e) => src(`earth ${e.key}`, e.source));
facts.forEach((f) => src(`fact ${f.label}`, f.source));
src("synopsis", synopsis.source);
lists.forEach((l) => l.slugs.forEach((s) => title(`list ${l.key}`, s)));
src("official list", lists[0].source);
recommendedExtras.forEach((r) => title("recommended", r.slug));

// Wikipedia text (CC BY-SA 4.0) must keep its article and exact-revision link for the credit line.
const wikiOk = (s?: { title?: string; url?: string }) => !!s?.title && /^https:\/\/en\.wikipedia\.org\/.*oldid=\d+/.test(s.url ?? "");
for (const [slug, w] of Object.entries(wikiPlots as Record<string, { sources: { title: string; url: string }[] }>)) {
  title("wiki plot", slug);
  if (!w.sources.length || !w.sources.every(wikiOk)) errors.push(`wiki plot ${slug}: missing Wikipedia credit`);
}
for (const [slug, w] of Object.entries(wikiChars as Record<string, { source: { title: string; url: string } }>)) {
  if (!characters.some((c) => c.slug === slug)) errors.push(`wiki character ${slug}: unknown character`);
  if (!wikiOk(w.source)) errors.push(`wiki character ${slug}: missing Wikipedia credit`);
}

if (errors.length) {
  console.error(`\n✗ Source check failed (${errors.length}):\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log(`✓ Source check: ${titles.length} titles, ${doomCases.length} Doom cases, ${postCredits.length} credits scenes, ${characters.length} characters, ${beats.length} story beats — all sourced.`);
