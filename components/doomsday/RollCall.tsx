"use client";

import { useState } from "react";
import Link from "next/link";
import { statusLabel, TIME_URL, type Fate, type Status } from "@/data/rollcall";

export type FateCard = Fate & { photo: string | null };

const tone: Record<Status, string> = {
  dead: "bg-alarm text-white",
  captured: "bg-[#e9b44c] text-[#1a1203]",
  changed: "bg-[#7c6cf0] text-white",
  unclear: "bg-white/20 text-ink",
  ruler: "bg-doom text-[#04110a]",
  arrived: "bg-[#5fb0ff] text-[#03101c]",
};

const filters: { key: "all" | Status; label: string }[] = [
  { key: "all", label: "Everyone" },
  { key: "dead", label: "Dead" },
  { key: "captured", label: "Captured" },
  { key: "changed", label: "Changed" },
  { key: "unclear", label: "Unclear" },
];

/** Every character's fate as a card: tap to flip it over. */
export function RollCall({ fates }: { fates: FateCard[] }) {
  const [f, setF] = useState<"all" | Status>("all");
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const shown = fates.filter((x) => f === "all" || x.status === f);
  const count = (k: "all" | Status) => (k === "all" ? fates.length : fates.filter((x) => x.status === k).length);
  const flip = (n: string) => setFlipped((s) => { const t = new Set(s); if (t.has(n)) t.delete(n); else t.add(n); return t; });
  const allFlipped = shown.every((x) => flipped.has(x.name));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((x) => (
          <button
            key={x.key}
            onClick={() => setF(x.key)}
            aria-pressed={f === x.key}
            className={`rounded-full border px-4 py-2 text-[14px] transition ${f === x.key ? "border-doom bg-doom/15 text-doom-bright" : "border-white/10 text-ink/75 hover:border-white/25 hover:text-ink"}`}
          >
            {x.label} <span className="mono ml-1 text-[11px] opacity-70">{count(x.key)}</span>
          </button>
        ))}
        <button
          onClick={() => setFlipped(allFlipped ? new Set() : new Set(shown.map((x) => x.name)))}
          className="ml-auto text-[13px] text-muted underline decoration-muted/40 underline-offset-2 hover:text-ink"
        >
          {allFlipped ? "Flip them back" : "Flip all"}
        </button>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {shown.map((x) => {
          const on = flipped.has(x.name);
          return (
            <li key={x.name} className="flip-card aspect-[3/4]">
              <button onClick={() => flip(x.name)} aria-pressed={on} aria-label={`${x.name}: ${statusLabel[x.status]}. ${on ? "Hide" : "Show"} what happens`} className={`flip-inner h-full w-full text-left ${on ? "is-flipped" : ""}`}>
                {/* front */}
                <span className="flip-face overflow-hidden rounded-2xl bg-panel ring-1 ring-white/10">
                  {x.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={x.photo} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${x.status === "dead" ? "grayscale" : ""}`} />
                  ) : null}
                  <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(3_8_6/.95)_10%,transparent_60%)]" />
                  {x.status === "dead" && <span className="absolute inset-0 bg-alarm/10 mix-blend-multiply" />}
                  <span className={`mono absolute left-2.5 top-2.5 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tone[x.status]}`}>{statusLabel[x.status]}</span>
                  {x.debated && <span className="mono absolute right-2.5 top-2.5 rounded border border-[#e9b44c]/60 bg-black/50 px-1.5 py-0.5 text-[9px] tracking-wider text-[#e9b44c]">DEBATED</span>}
                  <span className="absolute inset-x-3 bottom-3">
                    <span className="display block text-[22px] leading-[0.95] text-ink">{x.name}</span>
                    <span className="mt-1 block text-[11px] text-muted">{x.actor} · tap to flip</span>
                  </span>
                </span>
                {/* back */}
                <span className="flip-face flip-back flex flex-col rounded-2xl border border-white/10 bg-[#0b1712] p-4">
                  <span className={`mono self-start rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tone[x.status]}`}>{statusLabel[x.status]}</span>
                  <span className="display mt-2 block text-xl leading-tight">{x.name}</span>
                  <span className="serif mt-2 block text-[14px] leading-snug text-ink/85">{x.line}</span>
                  <span className="mt-auto block pt-2 text-[10px] text-muted">{x.src === "TIME" ? "Per TIME" : "Per Wikipedia’s plot"}</span>
                </span>
              </button>
              <span className="mt-1.5 flex gap-3 px-1 text-[12px]">
                {x.slug && <Link href={`/characters/${x.slug}`} className="text-muted hover:text-ink">File →</Link>}
                {x.debated && <a href={`#theories-${x.debated}`} className="text-[#e9b44c] hover:underline">Theories →</a>}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-[12px] text-muted">
        Fates from Wikipedia’s plot and cast sections, plus{" "}
        <a href={TIME_URL} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">TIME’s accounting of every death</a> for those Wikipedia doesn’t cover. “Debated” means people have theories about it below.
      </p>
    </div>
  );
}
