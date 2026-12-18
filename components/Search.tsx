"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { titles, franchiseLabel, kindLabel } from "@/data/titles";
import { characters } from "@/data/characters";
import { earths, earthBy } from "@/data/earths";
import { tmdb, img } from "@/lib/tmdb";
import { profileFor } from "@/lib/people";
import { useScrollLock } from "@/lib/scrollLock";
import { useWatch } from "@/components/providers/Providers";

type Kind = "title" | "character" | "page";
type Item = {
  kind: Kind;
  label: string;
  sub: string;
  href: string;
  image?: string | null;
  slug?: string;
  tag?: { text: string; color: string };
  keywords?: string;
  cast?: { name: string; character: string }[];
};

const glyph: Record<string, string> = {
  "/watch": "✓", "/doom": "◈", "/multiverse": "◎", "/timeline": "⟶", "/characters": "◐",
  "/post-credits": "▶", "/trailers": "▷", "/release": "✦", "/about": "§", "/library": "▦",
};

const pages: Item[] = [
  { kind: "page", label: "New here? The story so far", sub: "Everything before Doomsday in 12 chapters", href: "/new-here" },
  { kind: "page", label: "Watch lists", sub: "Official 15 · Recommended · Deep Dive · Everything", href: "/watch" },
  { kind: "page", label: "Doom's Trail", sub: "Every Doom appearance so far", href: "/doom" },
  { kind: "page", label: "Library", sub: "Every film, series and special", href: "/library" },
  { kind: "page", label: "Seen Doomsday? The spoiler file", sub: "Post-credits scene, ending, who dies", href: "/doomsday" },
  { kind: "page", label: "Multiverse", sub: "The Earths named on screen", href: "/multiverse" },
  { kind: "page", label: "Timeline", sub: "Story order and release order", href: "/timeline" },
  { kind: "page", label: "Characters", sub: "Who you need to know", href: "/characters" },
  { kind: "page", label: "Post-credit scenes", sub: "Every mid- and post-credit scene", href: "/post-credits" },
  { kind: "page", label: "Trailers", sub: "Official trailers and clips", href: "/trailers" },
  { kind: "page", label: "Release info", sub: "Date, rating, cast, tickets", href: "/release" },
  { kind: "page", label: "Sources", sub: "Where every fact comes from", href: "/about" },
];

const starters = ["avengers-endgame", "spider-man-no-way-home", "the-fantastic-four-first-steps", "thunderbolts"];

function Highlight({ text, q }: { text: string; q: string }) {
  const n = q.trim().toLowerCase();
  const i = n ? text.toLowerCase().indexOf(n) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-doom-bright">{text.slice(i, i + n.length)}</span>
      {text.slice(i + n.length)}
    </>
  );
}

export function Search({ onClose }: { open?: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const router = useRouter();
  const { watched } = useWatch();
  useScrollLock(true);

  const titleItems = useMemo<Item[]>(
    () =>
      titles.map((t) => {
        const e = earthBy[t.earth];
        const cast = (tmdb(t.slug)?.cast ?? []).map((c) => ({ name: c.name, character: c.character }));
        return {
          kind: "title",
          slug: t.slug,
          label: t.title,
          sub: `${t.year} · ${kindLabel[t.kind]} · ${franchiseLabel[t.franchise]}`,
          href: `/library/${t.slug}`,
          image: tmdb(t.slug)?.poster ?? null,
          tag: e ? { text: e.code, color: e.color.atmosphere } : undefined,
          keywords: cast.map((c) => `${c.name} ${c.character}`).join(" "),
          cast,
        };
      }),
    [],
  );
  const charItems = useMemo<Item[]>(
    () =>
      characters.map((c) => ({
        kind: "character",
        label: c.name,
        sub: `${c.alias ? c.alias + " · " : ""}${c.actor}`,
        href: `/characters/${c.slug}`,
        image: profileFor(c.actor),
        tag: earthBy[c.earth] ? { text: earthBy[c.earth].code, color: earthBy[c.earth].color.atmosphere } : undefined,
        keywords: `${c.actor} ${c.alias ?? ""}`,
      })),
    [],
  );
  const pageItems = useMemo<Item[]>(
    () => [
      ...pages,
      ...earths.map((e) => ({ kind: "page" as const, label: e.code, sub: e.name, href: "/multiverse", tag: { text: "Universe", color: e.color.atmosphere } })),
    ],
    [],
  );

  const fuses = useMemo(() => {
    const opts = { keys: [{ name: "label", weight: 3 }, { name: "sub", weight: 1 }, { name: "keywords", weight: 1 }], threshold: 0.34, ignoreLocation: true };
    return { titles: new Fuse(titleItems, opts), chars: new Fuse(charItems, opts), pages: new Fuse(pageItems, opts) };
  }, [titleItems, charItems, pageItems]);

  const query = q.trim();
  const n = query.toLowerCase();
  // 0 = name starts with it, 1 = name contains it, 2 = actor/role/detail contains it, 3 = fuzzy only
  const rank = (it: Item) => {
    const l = it.label.toLowerCase();
    if (l.startsWith(n) || l.includes(" " + n)) return 0;
    if (l.includes(n)) return 1;
    if ((it.sub + " " + (it.keywords ?? "")).toLowerCase().includes(n)) return 2;
    return 3;
  };
  const pick = (f: Fuse<Item>, max: number) => {
    const all = f.search(query).map((r) => r.item);
    const exact = all.filter((i) => rank(i) < 3).sort((a, b) => rank(a) - rank(b));
    return (exact.length >= 3 ? exact : [...exact, ...all.filter((i) => rank(i) === 3)]).slice(0, max);
  };
  const sections: { name: string; items: Item[] }[] = query
    ? [
        { name: "Titles", items: pick(fuses.titles, 6) },
        { name: "Characters", items: pick(fuses.chars, 4) },
        { name: "Pages", items: pick(fuses.pages, 3) },
      ]
        .filter((s) => s.items.length)
        .sort((a, b) => rank(a.items[0]) - rank(b.items[0]))
    : [
        { name: "Start with", items: starters.map((s) => titleItems.find((t) => t.slug === s)).filter((x): x is Item => !!x) },
        { name: "Jump to", items: pages },
      ];
  const flat = sections.flatMap((s) => s.items);

  useEffect(() => {
    const id = setTimeout(() => input.current?.focus(), 30);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    rows.current[sel]?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const go = (it?: Item) => {
    if (!it) return;
    onClose();
    router.push(it.href);
  };

  // When a title matched on an actor or character, say who.
  const castHit = (it: Item) => {
    if (it.kind !== "title" || !query || it.label.toLowerCase().includes(query.toLowerCase())) return null;
    const n = query.toLowerCase();
    return it.cast?.find((c) => c.name.toLowerCase().includes(n) || c.character.toLowerCase().includes(n)) ?? null;
  };

  let idx = -1;
  return (
    <div
      className="search-overlay fixed inset-0 z-[70] flex items-start justify-center bg-[#020604]/75 px-3 pt-[9vh] backdrop-blur-md md:pt-[11vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div
        className="search-panel relative flex max-h-[80svh] w-full max-w-[720px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a1510]/95 shadow-[0_40px_120px_-20px_rgb(0_0_0/.8),0_0_0_1px_rgb(127_240_170/.06)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-doom-bright/60 to-transparent" aria-hidden="true" />

        <div className="flex items-center gap-3 border-b border-white/[.07] px-5 md:px-6">
          <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 text-doom-bright">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M11 11 L15 15" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <input
            ref={input}
            autoFocus
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, flat.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              if (e.key === "Enter") go(flat[sel]);
            }}
            placeholder="Search titles, characters, actors, universes…"
            className="no-ring h-16 w-full bg-transparent text-[18px] outline-none placeholder:text-muted/70 md:h-[68px] md:text-xl"
            aria-label="Search"
          />
          {q && (
            <button onClick={() => { setQ(""); setSel(0); input.current?.focus(); }} className="shrink-0 rounded-full px-2 py-1 text-[13px] text-muted hover:text-ink">
              Clear
            </button>
          )}
          <button onClick={onClose} className="mono shrink-0 rounded-md border border-white/15 px-2 py-1 text-[11px] text-muted hover:text-ink" aria-label="Close search">
            ESC
          </button>
        </div>

        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3 pt-2 md:px-4">
          {flat.length === 0 && (
            <div className="px-4 py-14 text-center">
              <p className="display text-3xl">No match for “{query}”</p>
              <p className="mt-2 text-[14px] text-muted">Try a title, a hero, an actor, or an Earth like “838”.</p>
            </div>
          )}

          {sections.map((s) => (
            <section key={s.name} className="pt-3">
              <h3 className="mono px-3 pb-2 text-[11px] tracking-[0.2em] text-muted">{s.name.toUpperCase()}</h3>
              <ul className={!query && s.name === "Jump to" ? "grid grid-cols-1 gap-1 sm:grid-cols-2" : "flex flex-col gap-1"}>
                {s.items.map((it) => {
                  idx++;
                  const i = idx;
                  const active = i === sel;
                  const hit = castHit(it);
                  const seen = it.slug && watched.has(it.slug);
                  return (
                    <li key={s.name + it.href + it.label}>
                      <button
                        ref={(el) => { rows.current[i] = el; }}
                        onMouseMove={() => sel !== i && setSel(i)}
                        onClick={() => go(it)}
                        className={`group relative flex w-full items-center gap-4 rounded-2xl px-3 py-2.5 text-left transition-colors ${active ? "bg-white/[.07]" : "hover:bg-white/[.04]"}`}
                      >
                        <span className={`absolute left-0 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full bg-doom-bright transition-opacity ${active ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
                        {it.kind === "page" ? (
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.03] text-[17px]" style={{ color: it.tag?.color ?? "var(--doom-bright)" }}>
                            {it.tag ? "◎" : glyph[it.href] ?? "→"}
                          </span>
                        ) : it.kind === "character" ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={img(it.image ?? null, "w185") ?? ""} alt="" className="h-11 w-11 shrink-0 rounded-full bg-panel object-cover ring-1 ring-white/10" />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={img(it.image ?? null, "w92") ?? ""} alt="" className="h-[60px] w-10 shrink-0 rounded-md bg-panel object-cover ring-1 ring-white/10" />
                        )}
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="flex items-center gap-2">
                            <span className="truncate text-[15px] font-medium text-ink"><Highlight text={it.label} q={query} /></span>
                            {seen && <span className="mono shrink-0 rounded bg-doom/20 px-1.5 text-[10px] text-doom-bright">WATCHED</span>}
                          </span>
                          <span className="truncate text-[13px] text-muted">
                            {hit ? <>with <Highlight text={hit.name} q={query} />{hit.character && <> as <Highlight text={hit.character} q={query} /></>}</> : <Highlight text={it.sub} q={query} />}
                          </span>
                        </span>
                        {it.tag && it.kind !== "page" && (
                          <span className="mono hidden shrink-0 rounded-full border px-2 py-0.5 text-[10px] sm:inline" style={{ borderColor: it.tag.color + "66", color: it.tag.color }}>
                            {it.tag.text}
                          </span>
                        )}
                        <span className={`mono shrink-0 text-[12px] text-doom-bright transition-opacity ${active ? "opacity-100" : "opacity-0"}`} aria-hidden="true">↵</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <div className="hidden items-center gap-5 border-t border-white/[.07] px-6 py-3 text-[12px] text-muted sm:flex">
          <span><kbd className="mono mr-1.5 rounded border border-white/15 px-1.5 py-0.5 text-[10px]">↑↓</kbd>move</span>
          <span><kbd className="mono mr-1.5 rounded border border-white/15 px-1.5 py-0.5 text-[10px]">↵</kbd>open</span>
          <span><kbd className="mono mr-1.5 rounded border border-white/15 px-1.5 py-0.5 text-[10px]">esc</kbd>close</span>
          <span className="ml-auto mono text-[11px]">{titles.length} titles · {characters.length} characters</span>
        </div>
      </div>
    </div>
  );
}
