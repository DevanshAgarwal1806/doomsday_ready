"use client";

import { useState } from "react";
import { SpoilerText } from "@/components/SpoilerText";

export type Block = { heading?: string; paragraphs: string[] };
export type Episode = { season?: string; no?: string; title: string; summary: string };
export type WikiSource = { title: string; url: string };

const minutes = (words: number) => Math.max(1, Math.round(words / 230));
const count = (s: string[]) => s.join(" ").split(/\s+/).length;

/** Wikipedia credit, required by CC BY-SA 4.0: article, exact revision link, licence. */
export function WikiCredit({ sources, what }: { sources: WikiSource[]; what: string }) {
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
      <span className="stamp !px-1.5 !py-0 !text-[10px] text-ink/70" style={{ transform: "rotate(0deg)" }}>Wikipedia</span>
      <span>{what} from</span>
      {sources.map((s, i) => (
        <span key={s.url}>
          <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">“{s.title}”</a>
          {i < sources.length - 1 ? "," : ""}
        </span>
      ))}
      <span>
        on Wikipedia, licensed{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">CC BY-SA 4.0</a>.
      </span>
    </p>
  );
}

/** Long text, collapsed to a preview with a fade until the reader asks for the rest. */
export function LongRead({ blocks, slug, label, sources, what }: { blocks: Block[]; slug?: string; label: string; sources: WikiSource[]; what: string }) {
  const [open, setOpen] = useState(false);
  const words = count(blocks.flatMap((b) => b.paragraphs));
  const preview = blocks[0] ? [{ ...blocks[0], paragraphs: blocks[0].paragraphs.slice(0, 2) }] : [];
  const shown = open ? blocks : preview;
  return (
    <div>
      <SpoilerText slug={slug} className="relative">
        <div className="serif flex flex-col gap-4 text-[17px] leading-[1.75] text-ink/85">
          {shown.map((b, i) => (
            <div key={i} className="flex flex-col gap-4">
              {b.heading && <h3 className="display mt-4 text-3xl text-ink first:mt-0">{b.heading}</h3>}
              {b.paragraphs.map((p, k) => <p key={k}>{p}</p>)}
            </div>
          ))}
        </div>
        {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c1a12] to-transparent" aria-hidden="true" />}
      </SpoilerText>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-doom/50 px-5 text-[14px] font-medium text-doom-bright transition hover:bg-doom/10"
      >
        {open ? "Show less ↑" : `${label} · ${minutes(words)} min read ↓`}
      </button>
      <WikiCredit sources={sources} what={what} />
    </div>
  );
}

/** Episode guide: seasons, then episodes that open one at a time (or all at once). */
export function EpisodeGuide({ episodes, slug, sources }: { episodes: Episode[]; slug?: string; sources: WikiSource[] }) {
  const seasons = [...new Set(episodes.map((e) => e.season ?? ""))];
  const [season, setSeason] = useState(seasons[0]);
  const [openSet, setOpenSet] = useState<Set<number>>(new Set());
  const list = episodes.map((e, i) => ({ ...e, i })).filter((e) => (e.season ?? "") === season);
  const allOpen = list.every((e) => openSet.has(e.i));
  const toggle = (i: number) => setOpenSet((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {seasons.length > 1 && (
          <div className="glass flex rounded-full p-1 text-[13px]" role="group" aria-label="Season">
            {seasons.map((s) => (
              <button key={s} onClick={() => setSeason(s)} aria-pressed={season === s} className={`rounded-full px-4 py-1.5 ${season === s ? "bg-doom font-semibold text-[#04110a]" : "text-ink/75"}`}>{s}</button>
            ))}
          </div>
        )}
        <button
          onClick={() => setOpenSet((s) => { const n = new Set(s); for (const e of list) { if (allOpen) n.delete(e.i); else n.add(e.i); } return n; })}
          className="ml-auto text-[13px] text-doom-bright underline underline-offset-4"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <ol className="mt-4 flex flex-col gap-2">
        {list.map((e, k) => {
          const open = openSet.has(e.i);
          return (
            <li key={e.i} className={`rounded-2xl border transition-colors ${open ? "border-white/10 bg-white/[.04]" : "border-transparent hover:bg-white/[.03]"}`}>
              <button onClick={() => toggle(e.i)} aria-expanded={open} className="flex w-full items-center gap-4 px-4 py-3 text-left">
                <span className="mono w-7 shrink-0 text-[12px] text-muted">{String(k + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-[16px] font-medium">{e.title}</span>
                <span className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">⌄</span>
              </button>
              {open && (
                <SpoilerText slug={slug} className="serif px-4 pb-4 pl-[3.75rem] text-[16px] leading-[1.7] text-ink/85">
                  <p>{e.summary}</p>
                </SpoilerText>
              )}
            </li>
          );
        })}
      </ol>
      <WikiCredit sources={sources} what="Episode summaries" />
    </div>
  );
}
