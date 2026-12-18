"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { earths } from "@/data/earths";
import { titles } from "@/data/titles";
import { tmdb, img } from "@/lib/tmdb";
import type { EarthKey } from "@/data/types";
import { SpoilerText } from "@/components/SpoilerText";

const pos: Record<EarthKey, { x: number; y: number; r: number }> = {
  "616": { x: 50, y: 52, r: 15 },
  "828": { x: 80, y: 28, r: 9 },
  "838": { x: 22, y: 26, r: 8 },
  "10005": { x: 74, y: 80, r: 10 },
  raimi: { x: 14, y: 66, r: 6.5 },
  webb: { x: 30, y: 86, r: 6 },
  tva: { x: 50, y: 12, r: 5.5 },
};

/** Crossings shown on screen only. */
const links: { a: EarthKey; b: EarthKey; label: string }[] = [
  { a: "828", b: "616", label: "A ship from another dimension (Thunderbolts*)" },
  { a: "616", b: "838", label: "Strange & America Chavez (Multiverse of Madness)" },
  { a: "raimi", b: "616", label: "Tobey Maguire's Peter (No Way Home)" },
  { a: "webb", b: "616", label: "Andrew Garfield's Peter (No Way Home)" },
  { a: "10005", b: "tva", label: "Deadpool taken to the TVA (Deadpool & Wolverine)" },
  { a: "tva", b: "616", label: "Loki arrested by the TVA (Loki)" },
];

export function Planet({ k, size, active }: { k: EarthKey; size: string; active: boolean }) {
  const e = earths.find((x) => x.key === k)!;
  const tint = k === "616" ? "#ffffff00" : e.color.light + "55";
  return (
    <span
      className="planet relative block rounded-full"
      style={{
        width: size,
        aspectRatio: "1",
        backgroundImage: `radial-gradient(circle at 32% 30%, rgb(255 255 255 / .12), transparent 38%, rgb(0 0 0 / .7) 78%), linear-gradient(${tint}, ${tint}), url(/textures/earth_day_1k.jpg)`,
        backgroundSize: "100% 100%, 100% 100%, 200% 100%",
        backgroundBlendMode: "normal, overlay, normal",
        boxShadow: `0 0 ${active ? 70 : 40}px ${active ? 10 : 2}px ${e.color.atmosphere}${active ? "aa" : "55"}, inset 0 0 20px ${e.color.atmosphere}88`,
        animationDuration: `${40 + size.length * 3}s`,
      }}
    />
  );
}

export function MultiverseMap() {
  const [sel, setSel] = useState<EarthKey>("616");
  const [hover, setHover] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  /** Open a universe; if the reader is deep in the previous file, bring them back to the top of the new one. */
  const open = (k: EarthKey) => {
    setSel(k);
    const el = panel.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (top < 0 || !desktop) window.scrollTo({ top: window.scrollY + top - 112, behavior: "smooth" });
  };
  const e = earths.find((x) => x.key === sel)!;
  const its = titles.filter((t) => t.earth === sel).sort((a, b) => (a.released ?? "").localeCompare(b.released ?? ""));
  const people = Array.from(
    new Map(its.flatMap((t) => (tmdb(t.slug)?.cast ?? []).slice(0, 4)).filter((c) => c.character).map((c) => [c.character.split(" / ")[0], c])).values(),
  ).slice(0, 12);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (ev: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", `${((ev.clientX - r.left) / r.width - 0.5) * -14}px`);
      el.style.setProperty("--py", `${((ev.clientY - r.top) / r.height - 0.5) * -14}px`);
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="mx-auto grid max-w-[1320px] gap-8 px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      {/* Pinned on desktop; never taller than the screen, so it always keeps a gap below it. */}
      <div className="@container lg:sticky lg:top-28 lg:self-start">
      <div ref={wrap} className="relative mx-auto aspect-square max-w-full overflow-hidden rounded-3xl border border-line bg-[radial-gradient(ellipse_at_center,#0c1f16,#030806_70%)] md:aspect-[4/3.4] lg:h-[min(85cqw,calc(100svh-10rem))]">
        <div className="starfield absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-doom/40 bg-black/50 px-3.5 py-1.5 text-[12px] text-ink/90 backdrop-blur md:left-5 md:top-5 md:text-[13px]">
          <span className="relative flex h-2 w-2" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-doom-bright opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-doom-bright" /></span>
          Tap any universe to open its file
        </div>
        <div className="absolute inset-0 transition-transform duration-700 ease-out" style={{ transform: "translate(var(--px,0), var(--py,0))" }}>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {links.map((l, i) => {
              const A = pos[l.a], B = pos[l.b];
              const on = sel === l.a || sel === l.b;
              return (
                <path
                  key={i}
                  d={`M ${A.x} ${A.y} Q ${(A.x + B.x) / 2 + (A.y - B.y) * 0.15} ${(A.y + B.y) / 2 + (B.x - A.x) * 0.15} ${B.x} ${B.y}`}
                  fill="none"
                  stroke={on ? "#7ff0aa" : "rgb(255 255 255 / .18)"}
                  strokeWidth={on ? 0.45 : 0.25}
                  strokeDasharray="1 1.2"
                  className="flow"
                  vectorEffect="non-scaling-stroke"
                  style={{ strokeWidth: on ? 2 : 1 }}
                  onMouseEnter={() => setHover(l.label)}
                  onMouseLeave={() => setHover(null)}
                />
              );
            })}
          </svg>
          {earths.map((x) => {
            const p = pos[x.key];
            const on = sel === x.key;
            return (
              <button
                key={x.key}
                onClick={() => open(x.key)}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.r * 1.25}%` }}
                aria-pressed={on}
                aria-label={`${x.code}: ${x.name}`}
              >
                <span className={`block w-full transition-transform duration-500 ${on ? "scale-110" : "group-hover:scale-105"}`}>
                  <Planet k={x.key} size="100%" active={on} />
                </span>
                <span className={`mono whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] md:text-[12px] ${on ? "bg-black/60 text-ink" : "text-ink/70"}`} style={{ color: on ? x.color.atmosphere : undefined }}>
                  {x.code}
                </span>
              </button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden p-4 text-center text-[13px] text-muted md:block">
          {hover ?? "Dotted lines are crossings between universes shown on screen. Hover one to see which."}
        </div>
      </div>
      </div>

      <aside ref={panel} className="glass-strong scroll-mt-28 rounded-3xl p-7 lg:self-start" aria-live="polite">
        <div className="mono text-[12px]" style={{ color: e.color.atmosphere }}>{e.namedIn.startsWith("Not") ? e.namedIn : `NAMED ON SCREEN IN ${e.namedIn.toUpperCase()}`}</div>
        <h2 className="display mt-2 text-6xl" style={{ color: e.color.light }}>{e.code}</h2>
        <p className="mt-1 text-lg">{e.name}</p>
        <p className="mt-4 leading-relaxed text-ink/80">{e.about}</p>
        {e.story && (
          <SpoilerText slug={e.storySpoils} className="serif mt-5 flex flex-col gap-3 border-l-2 border-white/15 pl-4 text-[16px] leading-relaxed text-ink/85">
            {e.story.map((p, i) => <p key={i}>{p}</p>)}
          </SpoilerText>
        )}
        {e.afterDoomsday && (
          <div className="mt-5 rounded-2xl border border-alarm/25 bg-alarm/[.06] p-4">
            <p className="mono text-[11px] tracking-[0.2em] text-alarm">AFTER DOOMSDAY</p>
            <SpoilerText slug="avengers-doomsday" as="p" className="serif mt-2 text-[15px] leading-relaxed text-ink/85">{e.afterDoomsday}</SpoilerText>
            <p className="mt-2 text-[11px] text-muted">Per Wikipedia’s plot summary (CC BY-SA). <Link href="/doomsday" className="underline underline-offset-2 hover:text-ink">The spoiler file →</Link></p>
          </div>
        )}
        <h3 className="mono mt-7 text-[11px] tracking-wider text-muted">TITLES ({its.length})</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {its.map((t) => (
            <li key={t.slug}>
              <Link href={`/library/${t.slug}`} className="flex items-center gap-2 rounded-lg bg-white/5 py-1 pl-1 pr-3 text-[13px] hover:bg-white/10">
                {tmdb(t.slug)?.poster && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img(tmdb(t.slug)!.poster, "w92")!} alt="" className="h-9 w-6 rounded object-cover" />
                )}
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="mono mt-7 text-[11px] tracking-wider text-muted">WHO LIVES HERE</h3>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {people.map((c) => (
            <li key={c.name} className="flex items-center gap-2 text-[13px]">
              {c.profile ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img(c.profile, "w92")!} alt="" className="h-8 w-8 rounded-full object-cover" />
              ) : <span className="h-8 w-8 rounded-full bg-panel" />}
              <span className="min-w-0 truncate">{c.character}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[12px] text-muted">Source: {e.source.ref}. Characters from TMDB credits of this universe&apos;s titles.</p>
      </aside>
    </div>
  );
}
