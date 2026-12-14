"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { titles, franchiseLabel, kindLabel } from "@/data/titles";
import { earthBy, earths } from "@/data/earths";
import { plots } from "@/data/plots";
import { tmdb, img, runtimeLabel } from "@/lib/tmdb";
import { useWatch } from "@/components/providers/Providers";
import { SpoilerText } from "@/components/SpoilerText";
import { useScrollLock } from "@/lib/scrollLock";
import { Stamp } from "@/components/Stamp";
import type { Title } from "@/data/types";

type Sort = "release" | "story" | "relevance";
const franchises = Object.keys(franchiseLabel) as Title["franchise"][];
const kinds = ["film", "series", "special", "re-release"] as Title["kind"][];

function Chip({ on, onClick, children, color }: { on: boolean; onClick: () => void; children: React.ReactNode; color?: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] transition ${on ? "border-doom bg-doom/15 text-ink" : "border-white/12 text-ink/70 hover:border-white/30 hover:text-ink"}`}
      style={on && color ? { borderColor: color, background: color + "22" } : undefined}
    >
      {children}
    </button>
  );
}

export function Library() {
  const [fr, setFr] = useState<Set<string>>(new Set());
  const [kd, setKd] = useState<Set<string>>(new Set());
  const [ea, setEa] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<Sort>("release");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Title | null>(null);
  const [full, setFull] = useState(false);
  useScrollLock(!!open);
  const { watched, toggle } = useWatch();

  const flip = (set: Set<string>, setter: (s: Set<string>) => void, v: string) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v); else n.add(v);
    setter(n);
  };

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return titles
      .filter((t) => (!fr.size || fr.has(t.franchise)) && (!kd.size || kd.has(t.kind)) && (!ea.size || ea.has(t.earth)))
      .filter((t) => !needle || t.title.toLowerCase().includes(needle) || (tmdb(t.slug)?.cast ?? []).some((c) => (c.name + " " + c.character).toLowerCase().includes(needle)))
      .sort((a, b) =>
        sort === "story" ? a.story - b.story : sort === "relevance" ? b.relevance - a.relevance || (a.released ?? "").localeCompare(b.released ?? "") : (a.released ?? "").localeCompare(b.released ?? ""),
      );
  }, [fr, kd, ea, sort, q]);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <div className="mx-auto max-w-[1320px] px-6">
      <div className="glass-strong sticky top-[88px] z-30 flex flex-col gap-3 rounded-2xl !bg-[#0a1610]/90 p-3 backdrop-blur-xl md:p-4">
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by title, actor or character…"
            className="glass h-10 min-w-0 flex-1 basis-[220px] rounded-full px-4 text-[14px] outline-none focus:border-doom-bright/60 placeholder:text-muted"
            aria-label="Filter titles"
          />
          <div className="glass flex shrink-0 rounded-full p-1 text-[13px]" role="group" aria-label="Sort">
            {(["release", "story", "relevance"] as Sort[]).map((s) => (
              <button key={s} onClick={() => setSort(s)} aria-pressed={sort === s} className={`whitespace-nowrap rounded-full px-3 py-1.5 md:px-3.5 ${sort === s ? "bg-doom font-semibold text-[#04110a]" : "text-ink/75"}`}>
                {s === "release" ? "Release" : s === "story" ? "Story order" : <>Relevance<span className="hidden md:inline"> to Doomsday</span></>}
              </button>
            ))}
          </div>
        </div>
        <div data-lenis-prevent-vertical className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 [mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-40px),transparent)] [scrollbar-width:none] md:-mx-4 md:px-4">
          {franchises.map((f) => <Chip key={f} on={fr.has(f)} onClick={() => flip(fr, setFr, f)}>{franchiseLabel[f]}</Chip>)}
          <span className="mx-1 w-px shrink-0 bg-white/10" />
          {kinds.map((k) => <Chip key={k} on={kd.has(k)} onClick={() => flip(kd, setKd, k)}>{kindLabel[k]}</Chip>)}
          <span className="mx-1 w-px shrink-0 bg-white/10" />
          {earths.map((e) => <Chip key={e.key} on={ea.has(e.key)} color={e.color.atmosphere} onClick={() => flip(ea, setEa, e.key)}>{e.code}</Chip>)}
        </div>
      </div>

      <p className="mono mt-6 text-[12px] text-muted">{shown.length} of {titles.length} titles</p>

      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {shown.map((t) => {
          const d = tmdb(t.slug);
          const e = earthBy[t.earth];
          const on = watched.has(t.slug);
          return (
            <li key={t.slug}>
              <button onClick={() => { setFull(false); setOpen(t); }} className="group block w-full text-left [perspective:900px]">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-panel shadow-[0_20px_40px_-20px_rgba(0,0,0,.8)] transition duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateX(4deg)_rotateY(-6deg)_translateY(-6px)]">
                  {d?.poster && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img(d.poster, "w342")!} alt="" loading="lazy" className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${on ? "opacity-50 grayscale" : ""}`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="absolute inset-x-0 top-0 h-1" style={{ background: e?.color.atmosphere }} />
                  {t.relevance === 3 && <span className="mono absolute left-2 top-3 rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-doom-bright">ESSENTIAL</span>}
                  {on && <Stamp kind="watched" tilt={-12} className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50" />}
                </div>
                <div className="mt-2.5 font-medium leading-tight transition group-hover:text-doom-bright">{t.title}</div>
                <div className="mt-0.5 text-[12px] text-muted">{t.year} · {kindLabel[t.kind]}</div>
              </button>
            </li>
          );
        })}
      </ul>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/65 backdrop-blur-sm md:items-center md:p-6" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
          <div data-lenis-prevent className="glass-strong relative max-h-[92svh] w-full max-w-[920px] overflow-y-auto overscroll-contain rounded-t-3xl md:rounded-3xl" onClick={(e) => e.stopPropagation()}>
            {tmdb(open.slug)?.backdrop && (
              <div className="relative h-56 md:h-72">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(tmdb(open.slug)!.backdrop, "w1280")!} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a12] to-transparent" />
              </div>
            )}
            <button onClick={() => setOpen(null)} className="glass absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full" aria-label="Close">✕</button>
            <div className="relative -mt-20 flex gap-6 px-6 pb-8 md:px-8">
              {tmdb(open.slug)?.poster && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img(tmdb(open.slug)!.poster, "w342")!} alt="" className="hidden h-60 w-40 shrink-0 rounded-xl object-cover shadow-2xl md:block" />
              )}
              <div className="min-w-0 flex-1 pt-14 md:pt-20">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                  <span className="mono rounded-full border px-2 py-0.5 text-[11px]" style={{ borderColor: earthBy[open.earth]?.color.atmosphere, color: earthBy[open.earth]?.color.atmosphere }}>{earthBy[open.earth]?.code}</span>
                  <span>{open.year}</span>·<span>{kindLabel[open.kind]}</span>·<span>{runtimeLabel(open.slug)}</span>
                </div>
                <h2 className="display mt-2 text-5xl">{open.title}</h2>
                <p className="serif mt-4 text-lg leading-relaxed">{plots[open.slug]?.short}</p>
                {full ? (
                  <SpoilerText slug={open.slug} className="serif mt-4 flex flex-col gap-3 text-[16px] leading-relaxed text-ink/85">
                    {plots[open.slug]?.full.map((p, i) => <p key={i}>{p}</p>)}
                    {plots[open.slug]?.recap && (
                      <div className="border-l-2 border-[#e9b44c]/50 pl-4">
                        <p className="mono text-[11px] tracking-[0.2em] text-[#e9b44c]">PER PUBLISHED RECAPS · sources on the full file</p>
                        {plots[open.slug]!.recap!.text.map((p, i) => <p key={i} className="mt-3">{p}</p>)}
                      </div>
                    )}
                  </SpoilerText>
                ) : (
                  <button onClick={() => setFull(true)} className="mt-4 text-[14px] text-doom-bright underline underline-offset-4">Read the full plot (spoilers) ↓</button>
                )}
                <h3 className="mono mt-6 text-[11px] tracking-wider text-muted">MAIN CHARACTERS</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {(tmdb(open.slug)?.cast ?? []).slice(0, 8).map((c) => (
                    <li key={c.name} className="glass rounded-full px-3 py-1 text-[13px]"><span className="text-ink">{c.character || c.name}</span> <span className="text-muted">· {c.name}</span></li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href={`/library/${open.slug}`} className="inline-flex h-11 items-center rounded-full bg-doom px-5 font-semibold text-[#04110a] hover:bg-doom-bright">Open the full file →</Link>
                  <button onClick={() => toggle(open.slug)} className="glass inline-flex h-11 items-center rounded-full px-5 hover:text-doom-bright">{watched.has(open.slug) ? "✓ Watched" : "Mark as watched"}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
