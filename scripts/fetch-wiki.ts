/**
 * Downloads the detailed plot (or episode-by-episode summaries) for every title, and the
 * on-screen biography for each character, from English Wikipedia. Writes
 * data/wiki-plots.json and data/wiki-characters.json.
 *
 *   npx tsx scripts/fetch-wiki.ts            (everything)
 *   npx tsx scripts/fetch-wiki.ts titles     (titles only)
 *   npx tsx scripts/fetch-wiki.ts titles avengers-doomsday   (refresh one title, keep the rest)
 *   npx tsx scripts/fetch-wiki.ts chars      (characters only)
 *
 * Text is Wikipedia's, licensed CC BY-SA 4.0. The site credits and links the exact
 * revision under every block that shows it.
 */
import { writeFileSync, existsSync, readFileSync } from "node:fs";
import { parse, type HTMLElement } from "node-html-parser";
import { titleArticles, characterArticles, listArticles, listNames } from "./wiki-map";

const UA = "DoomsdayDossierBuild/1.0 (non-commercial fan guide build script)";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Source = { title: string; url: string; revid: number };
type Page = Source & { root: HTMLElement };

async function page(title: string): Promise<Page | null> {
  const u = new URL("https://en.wikipedia.org/w/api.php");
  const q = { action: "parse", page: title, prop: "text|revid", redirects: "1", format: "json", formatversion: "2", disableeditsection: "1" };
  for (const [k, v] of Object.entries(q)) u.searchParams.set(k, v);
  for (let attempt = 0; attempt < 6; attempt++) {
    await sleep(1500 + attempt * 8000);
    const res = await fetch(u, { headers: { "User-Agent": UA, "Api-User-Agent": UA } });
    const txt = await res.text();
    let j: { error?: unknown; parse?: { title: string; revid: number; text: string } };
    try { j = JSON.parse(txt); } catch { console.error("   rate limited, waiting…"); continue; }
    if (j.error || !j.parse) return null;
    const t = j.parse.title;
    return {
      title: t,
      revid: j.parse.revid,
      url: `https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(t.replace(/ /g, "_"))}&oldid=${j.parse.revid}`,
      root: parse(j.parse.text),
    };
  }
  throw new Error(`Gave up on ${title}`);
}

function clean(el: HTMLElement): string {
  for (const x of el.querySelectorAll("sup, style, .mw-editsection, .reference, .noprint, .mw-empty-elt")) x.remove();
  return el.text
    .replace(/\[(?:\d+|[a-z]|citation needed|note \d+)\]/gi, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

/** Flatten the article body into [heading level, heading text] markers and content elements. */
function walk(root: HTMLElement) {
  const body = root.querySelector(".mw-parser-output") ?? root;
  const out: ({ h: number; text: string } | { el: HTMLElement })[] = [];
  for (const n of body.childNodes) {
    if (n.nodeType !== 1) continue;
    const el = n as HTMLElement;
    const tag = el.tagName?.toLowerCase() ?? "";
    let h: HTMLElement | null = null;
    if (/^h[2-6]$/.test(tag)) h = el;
    else if (el.classList?.contains("mw-heading")) h = el.querySelector("h2,h3,h4,h5,h6");
    if (h) out.push({ h: Number(h.tagName[1]), text: clean(h.clone() as HTMLElement) });
    else out.push({ el });
  }
  return out;
}

/** Content elements under the first heading (of `level`) that matches, until the next heading at that level or above. */
function section(root: HTMLElement, match: RegExp, level = 2) {
  const items = walk(root);
  const start = items.findIndex((x) => "h" in x && x.h === level && match.test(x.text));
  if (start < 0) return null;
  const res: typeof items = [];
  for (let i = start + 1; i < items.length; i++) {
    const x = items[i];
    if ("h" in x && x.h <= level) break;
    res.push(x);
  }
  return res;
}

const paragraphs = (items: ReturnType<typeof walk>) =>
  items.flatMap((x) => ("el" in x && x.el.tagName.toLowerCase() === "p" ? [clean(x.el)] : [])).filter((p) => p.length > 40);

function episodes(items: ReturnType<typeof walk>, season?: string) {
  const eps: { season?: string; no?: string; title: string; summary: string }[] = [];
  for (const x of items) {
    if (!("el" in x)) continue;
    const tables = x.el.tagName.toLowerCase() === "table" ? [x.el] : x.el.querySelectorAll("table");
    for (const tb of tables) {
      if (!/wikiepisodetable/.test(tb.getAttribute("class") ?? "")) continue;
      let pending: { no?: string; title: string } | null = null;
      for (const tr of tb.querySelectorAll("tr")) {
        const t = tr.querySelector("td.summary");
        if (t) {
          const no = tr.querySelector("th")?.text.trim();
          pending = { no, title: clean(t).replace(/^"|"$/g, "").replace(/^“|”$/g, "") };
          continue;
        }
        const d = tr.querySelector("td.description");
        if (d && pending) {
          const summary = clean(d);
          if (summary.length > 40) eps.push({ season, ...pending, summary });
          pending = null;
        }
      }
    }
  }
  return eps;
}

async function titlesRun() {
  const only = process.argv[3] ? new Set(process.argv[3].split(",")) : null;
  const out: Record<string, { sources: Source[]; plot?: string[]; episodes?: ReturnType<typeof episodes> }> = only ? JSON.parse(readFileSync("data/wiki-plots.json", "utf8")) : {};
  for (const [slug, arts] of Object.entries(titleArticles).filter(([s]) => !only || only.has(s))) {
    const entry: (typeof out)[string] = { sources: [] };
    for (const a of arts) {
      const p = await page(a);
      if (!p) { console.log(`✗ ${slug}: no article "${a}"`); continue; }
      const plot = section(p.root, /^(plot|synopsis|story)$/i);
      const paras = plot ? paragraphs(plot) : [];
      if (paras.length) {
        entry.plot = [...(entry.plot ?? []), ...paras];
      } else {
        const ep = section(p.root, /^episodes$/i);
        const season = arts.length > 1 ? (p.title.match(/season \d+/i)?.[0].replace(/^s/, "S") ?? p.title) : undefined;
        const list = ep ? episodes(ep, season) : [];
        if (list.length) entry.episodes = [...(entry.episodes ?? []), ...list];
      }
      if (entry.plot || entry.episodes) entry.sources.push({ title: p.title, url: p.url, revid: p.revid });
    }
    const words = [...(entry.plot ?? []), ...(entry.episodes ?? []).map((e) => e.summary)].join(" ").split(/\s+/).length;
    console.log(`${entry.sources.length ? "✓" : "✗"} ${slug}: ${entry.plot ? `${entry.plot.length} paragraphs` : `${entry.episodes?.length ?? 0} episodes`}, ~${words} words`);
    if (entry.sources.length) out[slug] = entry;
  }
  writeFileSync("data/wiki-plots.json", JSON.stringify(out, null, 1) + "\n");
}

type Sec = { heading: string; paragraphs: string[] };
const wordsOf = (s: Sec[]) => s.flatMap((x) => x.paragraphs).join(" ").split(/\s+/).length;

function toSections(items: ReturnType<typeof walk>, first = ""): Sec[] {
  const secs: Sec[] = [];
  let cur: Sec = { heading: first, paragraphs: [] };
  for (const x of items) {
    if ("h" in x) {
      if (cur.paragraphs.length) secs.push(cur);
      cur = { heading: x.text, paragraphs: [] };
    } else if (x.el.tagName.toLowerCase() === "p") {
      const t = clean(x.el);
      if (t.length > 40) cur.paragraphs.push(t);
    }
  }
  if (cur.paragraphs.length) secs.push(cur);
  // Animated and alternate-universe material is outside this guide's scope.
  return secs.filter((s) => !/what if|alternate|animated|variants? in|video game|reception|concept|casting|development/i.test(s.heading));
}

/** A character's entry inside a list article: the first heading (level 3+) whose text matches. */
function entry(root: HTMLElement, name: RegExp): Sec[] {
  const items = walk(root);
  const i = items.findIndex((x) => "h" in x && x.h >= 3 && name.test(x.text));
  if (i < 0) return [];
  const lvl = (items[i] as { h: number }).h;
  const res: typeof items = [];
  for (let k = i + 1; k < items.length; k++) {
    const x = items[k];
    if ("h" in x && x.h <= lvl) break;
    res.push(x);
  }
  return toSections(res);
}

/** Characters: the article's biography section, kept with its sub-headings (one per film or era). */
async function charsRun() {
  const prev: Record<string, { source: Source; sections: Sec[] }> = existsSync("data/wiki-characters.json") ? JSON.parse(readFileSync("data/wiki-characters.json", "utf8")) : {};
  const out = { ...prev };
  const lists: Page[] = [];
  for (const [slug, arts] of Object.entries(characterArticles)) {
    if (prev[slug] && wordsOf(prev[slug].sections) >= 400) continue; // already good
    let best: { source: Source; sections: Sec[] } | null = null;
    for (const a of arts) {
      const p = await page(a);
      if (!p || p.title.startsWith("Characters of the") || / in other media$/.test(p.title)) continue;
      const bio = section(p.root, /(fictional character )?biography|character arc|^appearances$|^history$|^story$/i);
      const secs = bio ? toSections(bio) : [];
      if (secs.length) { best = { source: { title: p.title, url: p.url, revid: p.revid }, sections: secs }; break; }
    }
    if ((!best || wordsOf(best.sections) < 400) && listNames[slug]) {
      if (!lists.length) for (const l of listArticles) { const p = await page(l); if (p) lists.push(p); }
      for (const l of lists) {
        const secs = entry(l.root, listNames[slug]);
        if (secs.length && (!best || wordsOf(secs) > wordsOf(best.sections))) best = { source: { title: l.title, url: l.url, revid: l.revid }, sections: secs };
        if (secs.length) break;
      }
    }
    if (best && wordsOf(best.sections) >= 300 && !/^appearances$/i.test(best.sections[0]?.heading ?? "")) { out[slug] = best; console.log(`✓ ${slug}: ${best.source.title}, ${best.sections.length} sections, ~${wordsOf(best.sections)} words`); }
    else { console.log(`✗ ${slug}: nothing found`); delete out[slug]; }
  }
  writeFileSync("data/wiki-characters.json", JSON.stringify(out, null, 1) + "\n");
}

(async () => {
  const which = process.argv[2];
  if (!which || which === "titles") await titlesRun();
  if (!which || which === "chars") await charsRun();
})();
