"use client";

import { useEffect, useRef } from "react";
import { Planet } from "@/components/multiverse/Map";
import type { EarthKey } from "@/data/types";

export type Resident = { name: string; photo: string | null; dead?: boolean };
export type LostWorld = {
  name: string;
  planets: EarthKey[];
  cause: string;
  by: string;
  text: string;
  stamp: string;
  residents: Resident[];
  born?: boolean;
};

/** Jagged fractures, drawn over a planet when its world falls. */
function Cracks() {
  return (
    <svg viewBox="0 0 100 100" className="cracks absolute inset-0 h-full w-full" aria-hidden="true">
      <path d="M50 46 L41 33 L44 22 L36 8" />
      <path d="M50 46 L63 40 L70 27 L84 22" />
      <path d="M50 46 L57 58 L54 70 L62 86" />
      <path d="M50 46 L38 52 L27 49 L14 58" />
      <path d="M44 22 L52 15" />
      <path d="M57 58 L69 63 L78 76" />
      <path d="M38 52 L35 64 L24 74" />
    </svg>
  );
}

const ORB = "clamp(112px, 15vw, 190px)";

function Orb({ k, born }: { k: EarthKey; born?: boolean }) {
  if (born)
    // Doom’s world: the same globe, washed in Doom green.
    return (
      <span
        className="planet relative block rounded-full"
        style={{
          width: ORB,
          aspectRatio: "1",
          backgroundImage: "radial-gradient(circle at 32% 30%, rgb(255 255 255 / .16), transparent 38%, rgb(0 0 0 / .72) 78%), linear-gradient(#3fbf74, #3fbf74), url(/textures/earth_day_1k.jpg)",
          backgroundSize: "100% 100%, 100% 100%, 200% 100%",
          backgroundBlendMode: "normal, color, normal",
          boxShadow: "0 0 80px 14px rgb(63 191 116 / .45), inset 0 0 24px rgb(63 191 116 / .8)",
        }}
      />
    );
  return (
    <span className="relative block rounded-full">
      <Planet k={k} size={ORB} active />
      <Cracks />
    </span>
  );
}

/** The worlds Doomsday destroys, one entry each. Every entry cracks, goes dark and gets struck off as it scrolls into view. */
export function Collapse({ worlds }: { worlds: LostWorld[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rows = list.current?.querySelectorAll<HTMLElement>("[data-world]");
    if (!rows) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-lost"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -35% 0px", threshold: 0.2 },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={list} className="border-b border-white/10">
      {worlds.map((w, i) => (
        <li key={w.name} data-world className={`world-row relative grid items-center gap-6 border-t border-white/10 py-10 md:grid-cols-[minmax(0,240px)_1fr] md:gap-12 md:py-14 ${w.born ? "is-born" : ""}`}>
          <div className="world-orb relative flex items-center">
            {w.planets.map((k, j) => (
              <span key={k} className={j > 0 ? "-ml-14 md:-ml-24" : ""}><Orb k={k} born={w.born} /></span>
            ))}
          </div>

          <div className="min-w-0">
            <p className={`mono text-[11px] tracking-[0.2em] ${w.born ? "text-doom-bright" : "text-muted"}`}>
              {w.born ? "WHAT’S LEFT" : `WORLD ${String(i + 1).padStart(2, "0")}`}
            </p>
            <h3 className="world-name display relative mt-2 inline-block text-5xl md:text-7xl">
              {w.name}
              {!w.born && <span className="world-strike" aria-hidden="true" />}
            </h3>
            <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
              <div>
                <dt className="mono text-[10px] tracking-[0.2em] text-muted">{w.born ? "MADE BY" : "CAUSE"}</dt>
                <dd className="mt-0.5 text-[16px] text-ink">{w.cause}</dd>
              </div>
              <div>
                <dt className="mono text-[10px] tracking-[0.2em] text-muted">{w.born ? "RULER" : "BY"}</dt>
                <dd className="mt-0.5 text-[16px] text-ink">{w.by}</dd>
              </div>
            </dl>
            <p className="serif mt-4 max-w-[60ch] text-[17px] leading-relaxed text-ink/80">{w.text}</p>
            {w.residents.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="mono text-[10px] tracking-[0.2em] text-muted">{w.born ? "AT HIS SIDE" : "WHO WAS THERE"}</span>
                <ul className="flex -space-x-2">
                  {w.residents.map((r) => (
                    <li key={r.name} title={r.dead ? `${r.name} (dies)` : r.name}>
                      {r.photo ? (
                        <span className={`block rounded-full border-2 ${r.dead ? "border-alarm" : "border-[#07090a]"}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={r.photo} alt={r.name} loading="lazy" className={`block h-10 w-10 rounded-full object-cover ${r.dead ? "grayscale" : ""}`} />
                        </span>
                      ) : (
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#07090a] bg-panel text-[12px] text-muted">{r.name[0]}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {w.residents.some((r) => r.dead) && <span className="text-[12px] text-muted"><span className="text-alarm">Red ring</span> = dies</span>}
              </div>
            )}
          </div>

          <span
            className={`world-stamp stamp absolute right-0 top-10 !border-[3px] !px-3 !py-1 !text-[15px] md:top-14 md:!text-[20px] ${w.born ? "text-doom-bright" : "text-alarm"}`}
            aria-hidden="true"
          >
            {w.stamp}
          </span>
        </li>
      ))}
    </ol>
  );
}
