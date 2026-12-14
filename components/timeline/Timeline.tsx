"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { titles, kindLabel } from "@/data/titles";
import { earths, earthBy } from "@/data/earths";
import { tmdb, img } from "@/lib/tmdb";
import { useWatch } from "@/components/providers/Providers";
import type { EarthKey } from "@/data/types";

type Mode = "story" | "release";
const lanes: EarthKey[] = ["tva", "616", "828", "10005", "raimi", "webb"];

export function Timeline() {
  const [mode, setMode] = useState<Mode>("story");
  const [hover, setHover] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const { watched } = useWatch();

  const ordered = useMemo(
    () => [...titles].filter((t) => t.kind !== "re-release").sort((a, b) => (mode === "story" ? a.story - b.story : (a.released ?? "").localeCompare(b.released ?? ""))),
    [mode],
  );
  const COL = 92;
  const LANE = 132;
  const X0 = 140;
  // Story order: every universe runs on its own clock, so each lane starts from its own
  // beginning. Release order: one shared axis, because release dates are real-world dates.
  const slot = useMemo(() => {
    const m = new Map<string, number>();
    if (mode === "release") ordered.forEach((t, i) => m.set(t.slug, i));
    else for (const k of lanes) ordered.filter((t) => t.earth === k).forEach((t, i) => m.set(t.slug, i));
    return m;
  }, [ordered, mode]);
  const cols = Math.max(...ordered.map((t) => slot.get(t.slug) ?? 0)) + 1;
  const width = cols * COL + X0 + 80;
  const xOf = (slug: string) => X0 + (slot.get(slug) ?? 0) * COL;

  // year markers for release mode
  const years = mode === "release" ? ordered.map((t, i) => ({ i, y: t.year })).filter((x, i, a) => i === 0 || a[i - 1].y !== x.y) : [];

  const drag = useRef<{ x: number; s: number } | null>(null);

  return (
    <div className="mx-auto max-w-[1320px] px-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="glass flex rounded-full p-1 text-[14px]" role="group" aria-label="Order">
          {(["story", "release"] as Mode[]).map((m) => (
            <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m} className={`rounded-full px-5 py-2 ${mode === m ? "bg-doom font-semibold text-[#04110a]" : "text-ink/75"}`}>
              {m === "story" ? "Story order" : "Release order"}
            </button>
          ))}
        </div>
        <p className="max-w-[70ch] text-[14px] text-muted">
          {mode === "story"
            ? "Each lane is a universe running on its own clock, so every lane starts from its own beginning. Read each lane left to right."
            : "All lanes share one axis: the order the titles came out in theaters and on streaming."}{" "}
          Drag or scroll sideways.
        </p>
      </div>

      <div
        ref={scroller}
        className="relative mt-6 cursor-grab overflow-x-auto rounded-3xl border border-line bg-[linear-gradient(180deg,#07130d,#040a07)] active:cursor-grabbing [scrollbar-color:#4fbf7e_transparent]"
        onPointerDown={(e) => { drag.current = { x: e.clientX, s: scroller.current!.scrollLeft }; }}
        onPointerMove={(e) => { if (drag.current && e.buttons) scroller.current!.scrollLeft = drag.current.s - (e.clientX - drag.current.x); }}
        onPointerUp={() => (drag.current = null)}
      >
        <div className="relative" style={{ width, height: lanes.length * LANE + 70 }}>
          {lanes.map((k, li) => {
            const e = earthBy[k];
            return (
              <div key={k} className="absolute inset-x-0 border-t border-white/5" style={{ top: li * LANE + 40, height: LANE }}>
                <span className="mono sticky left-0 z-10 inline-block rounded-r-full bg-black/70 px-3 py-1 text-[11px]" style={{ color: e.color.atmosphere }}>{e.code}</span>
                <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: `linear-gradient(90deg, transparent, ${e.color.atmosphere}55 10%, ${e.color.atmosphere}55 90%, transparent)` }} />
              </div>
            );
          })}
          {years.map(({ i, y }) => (
            <span key={y} className="mono absolute top-2 text-[11px] text-muted" style={{ left: X0 + i * COL }}>{y}</span>
          ))}
          <svg className="pointer-events-none absolute inset-0" width={width} height={lanes.length * LANE + 70} aria-hidden="true">
            {lanes.map((k) => {
              const inLane = ordered.filter((t) => t.earth === k);
              if (inLane.length < 2) return null;
              const y = lanes.indexOf(k) * LANE + 40 + LANE / 2;
              return (
                <polyline
                  key={k}
                  fill="none"
                  stroke={earthBy[k].color.atmosphere}
                  strokeOpacity={0.45}
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  points={inLane.map((t) => `${xOf(t.slug) + 30},${y}`).join(" ")}
                />
              );
            })}
          </svg>
          {ordered.map((t) => {
            const d = tmdb(t.slug);
            const top = lanes.indexOf(t.earth) * LANE + 40 + LANE / 2 - 45;
            const on = watched.has(t.slug);
            return (
              <Link
                key={t.slug}
                href={`/library/${t.slug}`}
                draggable={false}
                onMouseEnter={() => setHover(t.slug)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(t.slug)}
                className="group absolute transition-transform duration-300 hover:z-20 hover:scale-[1.6] focus:z-20 focus:scale-[1.6]"
                style={{ left: xOf(t.slug), top }}
                aria-label={`${t.title} (${t.year})`}
              >
                {d?.poster && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img(d.poster, "w154")!} alt="" draggable={false} loading="lazy" className={`h-[90px] w-[60px] rounded-md object-cover shadow-lg ring-1 ring-white/10 ${on ? "opacity-40 grayscale" : ""}`} style={{ boxShadow: t.relevance === 3 ? `0 0 18px ${earthBy[t.earth].color.atmosphere}88` : undefined }} />
                )}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="glass mt-4 flex min-h-[64px] items-center gap-4 rounded-2xl px-5 py-3 text-[14px]" aria-live="polite">
        {hover ? (
          <>
            <span className="display text-2xl">{titles.find((t) => t.slug === hover)?.title}</span>
            <span className="text-muted">{titles.find((t) => t.slug === hover)?.year} · {kindLabel[titles.find((t) => t.slug === hover)!.kind]} · {earthBy[titles.find((t) => t.slug === hover)!.earth].code}</span>
          </>
        ) : (
          <span className="text-muted">Hover a poster for details. Glowing posters are essential for Doomsday. Posters you&apos;ve watched are dimmed.</span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-muted">
        {earths.filter((e) => lanes.includes(e.key)).map((e) => (
          <span key={e.key} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: e.color.atmosphere }} />{e.code}</span>
        ))}
      </div>
    </div>
  );
}
