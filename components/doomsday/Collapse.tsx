"use client";

import { useEffect, useState } from "react";
import { Planet } from "@/components/multiverse/Map";
import type { EarthKey } from "@/data/types";

/** The worlds, in the order Doomsday destroys them. Story steps follow Wikipedia's plot. */
const worlds: { k: EarthKey; label: string; short: string; x: number; size: number; lost: number }[] = [
  { k: "raimi", label: "Peter Parker’s world", short: "Parker’s", x: 9, size: 64, lost: 1 },
  { k: "tva", label: "The TVA", short: "TVA", x: 27, size: 54, lost: 2 },
  { k: "10005", label: "Earth-10005", short: "10005", x: 46, size: 84, lost: 3 },
  { k: "828", label: "Earth-828", short: "828", x: 67, size: 92, lost: 5 },
  { k: "616", label: "Earth-616", short: "616", x: 89, size: 100, lost: 5 },
];

const steps = [
  { title: "The multiverse is collapsing", text: "Universes collide and die in “incursions”. Only a handful are left, and the heroes don’t yet know who is behind it." },
  { title: "Peter Parker’s world", text: "The X-Men’s world is about to collide with one protected by a Peter Parker (Tobey Maguire). Peace talks fail. Erik Lehnsherr detonates an antimatter bomb and destroys it." },
  { title: "The TVA", text: "At the end of time, Thor and Steve find Loki dead and the TVA destroyed. Doom tore out Loki’s World Heart. He caused the collapse." },
  { title: "Earth-10005", text: "Doom seizes the heroes’ cannons and turns the X-Men’s own cannon on their world. Scott Summers dies buying the others time to escape." },
  { title: "616 meets 828", text: "Only Earth-616 and Earth-828 remain. Bob, Xavier, Erik, Shang-Chi and Namor try to hold them apart, until a witch cuts Xavier’s link to Bob." },
  { title: "Doom’s new world", text: "As the last two worlds collide, Doom sacrifices James Rogers to complete his ritual and builds a new world from the wreckage. He rules it as God Emperor." },
];

/** Step through the end of the multiverse, world by world. */
export function Collapse() {
  const [s, setS] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = steps.length - 1;

  // Playing stops by itself at the last step.
  const running = playing && s < last;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setS((x) => x + 1), 2600);
    return () => clearTimeout(t);
  }, [running, s]);

  const merging = s >= 4;
  const merged = s >= 5;

  return (
    <div>
      <div className="relative h-[260px] overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(70%_90%_at_50%_50%,#0f2219,#050b08)] md:h-[320px]">
        <div className="starfield absolute inset-0 opacity-60" aria-hidden="true" />
        {worlds.map((w) => {
          const gone = s >= w.lost && w.lost < 5;
          const hit = s === w.lost && w.lost < 5;
          const x = merging && (w.k === "828" || w.k === "616") ? 78 : w.x;
          return (
            <div
              key={w.k}
              className="absolute top-1/2 flex flex-col items-center transition-all duration-[1200ms] ease-[cubic-bezier(.6,0,.2,1)]"
              style={{ left: `${x}%`, transform: `translate(-50%,-50%) scale(${gone ? 0.35 : merged && (w.k === "828" || w.k === "616") ? 0 : 1})`, opacity: gone ? 0.25 : merged && (w.k === "828" || w.k === "616") ? 0 : 1, filter: gone ? "grayscale(1)" : "none" }}
            >
              <div className="relative">
                {hit && <span className="collapse-burst absolute inset-[-40%] rounded-full" aria-hidden="true" />}
                <Planet k={w.k} size={`clamp(${Math.round(w.size * 0.55)}px, ${w.size / 11}vw, ${w.size}px)`} active={!gone} />
              </div>
              <span className={`mono mt-3 whitespace-nowrap text-[10px] md:text-[11px] ${gone ? "text-alarm" : "text-ink/70"}`}>{gone ? "LOST" : <><span className="md:hidden">{w.short}</span><span className="hidden md:inline">{w.label}</span></>}</span>
            </div>
          );
        })}
        {/* the new world */}
        <div className="absolute left-[78%] top-1/2 flex flex-col items-center transition-all duration-[1400ms] ease-out" style={{ transform: `translate(-50%,-50%) scale(${merged ? 1 : 0.2})`, opacity: merged ? 1 : 0 }}>
          <span className="block rounded-full" style={{ width: "clamp(90px, 13vw, 150px)", aspectRatio: "1", background: "radial-gradient(circle at 32% 30%, rgb(255 255 255 / .18), transparent 40%, rgb(0 0 0 / .75) 80%), url(/textures/earth_day_1k.jpg) 0 0 / 200% 100%", backgroundBlendMode: "normal", boxShadow: "0 0 90px 18px rgb(79 191 126 / .55), inset 0 0 30px rgb(79 191 126 / .7)", filter: "hue-rotate(70deg) saturate(1.4)" }} />
          <span className="mono mt-3 whitespace-nowrap text-[11px] text-doom-bright">DOOM’S NEW WORLD</span>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div aria-live="polite">
          <p className="mono text-[11px] tracking-[0.2em] text-alarm">STEP {s + 1} OF {steps.length}</p>
          <p className="display mt-1 text-3xl md:text-4xl">{steps[s].title}</p>
          <p className="serif mt-2 max-w-[62ch] text-[17px] leading-relaxed text-ink/85">{steps[s].text}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { setPlaying(false); setS((x) => Math.max(0, x - 1)); }} disabled={s === 0} className="glass h-11 w-11 rounded-full text-lg disabled:opacity-30" aria-label="Previous step">←</button>
          <button
            onClick={() => { if (s >= last) { setS(0); setPlaying(true); } else setPlaying(!running); }}
            className="h-11 rounded-full bg-alarm px-5 font-semibold text-white transition hover:brightness-110"
          >
            {running ? "Pause" : s >= last ? "Replay" : "Play"}
          </button>
          <button onClick={() => { setPlaying(false); setS((x) => Math.min(last, x + 1)); }} disabled={s === last} className="glass h-11 w-11 rounded-full text-lg disabled:opacity-30" aria-label="Next step">→</button>
        </div>
      </div>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {steps.map((_, i) => (
          <button key={i} tabIndex={-1} onClick={() => { setPlaying(false); setS(i); }} className="flex-1 py-2">
            <span className={`block h-1 rounded-full transition-colors ${i <= s ? "bg-alarm" : "bg-white/15"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
