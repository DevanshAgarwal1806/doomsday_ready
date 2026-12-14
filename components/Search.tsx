"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { titles, franchiseLabel } from "@/data/titles";
import { tmdb, img } from "@/lib/tmdb";

type Item = { label: string; sub: string; href: string; poster?: string | null; keywords?: string };

const pages: Item[] = [
  { label: "Watch lists", sub: "Official 15 · Recommended · Deep Dive · Everything", href: "/watch" },
  { label: "Doom's Trail", sub: "Every Doom appearance so far", href: "/doom" },
  { label: "Multiverse", sub: "The Earths named on screen", href: "/multiverse" },
  { label: "Timeline", sub: "Story order and release order", href: "/timeline" },
  { label: "Characters", sub: "Who you need to know", href: "/characters" },
  { label: "Post-credit scenes", sub: "Every mid- and post-credit scene", href: "/post-credits" },
  { label: "Trailers", sub: "Official trailers and clips", href: "/trailers" },
  { label: "Release info", sub: "Date, rating, cast, tickets", href: "/release" },
  { label: "Sources", sub: "Where every fact comes from", href: "/about" },
];

export function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const items = useMemo<Item[]>(
    () => [
      ...titles.map((t) => ({
        label: t.title,
        sub: `${t.year} · ${franchiseLabel[t.franchise]}`,
        href: `/library/${t.slug}`,
        poster: tmdb(t.slug)?.poster,
        keywords: (tmdb(t.slug)?.cast ?? []).map((c) => `${c.name} ${c.character}`).join(" "),
      })),
      ...pages,
    ],
    [],
  );
  const fuse = useMemo(() => new Fuse(items, { keys: [{ name: "label", weight: 3 }, "sub", "keywords"], threshold: 0.35, ignoreLocation: true }), [items]);
  const results = q.trim() ? fuse.search(q).slice(0, 8).map((r) => r.item) : pages.slice(0, 6);

  useEffect(() => {
    const id = setTimeout(() => input.current?.focus(), 30);
    return () => clearTimeout(id);
  }, []);

  if (!open) return null;
  const go = (it?: Item) => { if (!it) return; onClose(); router.push(it.href); };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search">
      <div className="glass-strong w-full max-w-[640px] overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          autoFocus
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === "Enter") go(results[sel]);
          }}
          placeholder="Search titles, characters, actors…"
          className="w-full border-b border-white/10 bg-transparent px-5 py-4 text-lg outline-none placeholder:text-muted"
        />
        <ul className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-4 py-6 text-muted">Nothing matches “{q}”.</li>}
          {results.map((r, i) => (
            <li key={r.href}>
              <button
                onMouseEnter={() => setSel(i)}
                onClick={() => go(r)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${i === sel ? "bg-white/10" : ""}`}
              >
                {r.poster !== undefined ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img(r.poster, "w92") ?? ""} alt="" className="h-12 w-8 rounded object-cover bg-panel" />
                ) : (
                  <span className="flex h-12 w-8 items-center justify-center rounded bg-doom/15 text-doom-bright">→</span>
                )}
                <span className="flex flex-col">
                  <span className="font-medium">{r.label}</span>
                  <span className="text-[13px] text-muted">{r.sub}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
