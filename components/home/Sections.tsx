"use client";

import Link from "next/link";
import { useRef } from "react";
import { lists } from "@/data/watchlists";
import { doomCases } from "@/data/doom";
import { facts, synopsis, ticketsUrl } from "@/data/facts";
import { useWatch } from "@/components/providers/Providers";
import { tmdb, img, doomsday } from "@/lib/tmdb";
import { SourceLine, Stamp } from "@/components/Stamp";
import { SpoilerText } from "@/components/SpoilerText";
import { Countdown } from "@/components/Countdown";

/** Pointer-follow glow for .spotlight cards */
export function useSpotlight() {
  return (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
}

export function StartHere() {
  const { watched } = useWatch();
  const glow = useSpotlight();
  const cards = lists.slice(0, 3);
  return (
    <section className="horizon pt-40 pb-24" aria-labelledby="start-h">
      <div className="mx-auto max-w-[1320px] px-6">
        <p className="mono text-center text-[12px] tracking-[0.25em] text-doom-bright">BEFORE DECEMBER 18</p>
        <h2 id="start-h" className="display mt-3 text-center text-6xl md:text-8xl">How ready are you?</h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-center text-muted">
          Pick a watch list and tick titles off as you go. Your progress stays on this device, and it lifts the spoiler blur on what you&apos;ve seen.
        </p>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((l, i) => {
            const done = l.slugs.filter((s) => watched.has(s)).length;
            const pct = Math.round((done / l.slugs.length) * 100);
            const picks: Record<string, string[]> = {
              official: ["x-men", "avengers-endgame", "the-fantastic-four-first-steps"],
              recommended: ["avengers-endgame-encore", "visionquest", "spider-man-brand-new-day"],
              deep: ["logan", "captain-america-civil-war", "spider-man-2002"],
            };
            const posters = picks[l.key] ?? l.slugs.slice(0, 3);
            return (
              <Link
                key={l.key}
                href={`/watch?list=${l.key}`}
                onPointerMove={glow}
                className="tilt-card spotlight glass group relative flex flex-col overflow-hidden rounded-3xl p-7"
                style={{ ["--ry" as string]: `${(i - 1) * -8}deg` }}
              >
                <div className="flex items-start justify-between">
                  <span className="mono text-[12px] text-muted">LIST {String(i + 1).padStart(2, "0")}</span>
                  {i === 0 && <Stamp kind="official" />}
                </div>
                <div className="relative mt-6 h-44">
                  {posters.map((s, j) => {
                    const p = img(tmdb(s)?.poster, "w342");
                    return p ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={s}
                        src={p}
                        alt=""
                        loading="lazy"
                        className="absolute top-0 h-44 w-[30%] rounded-lg object-cover shadow-2xl transition-transform duration-500 group-hover:-translate-y-2"
                        style={{ left: `${j * 22 + 8}%`, transform: `rotate(${(j - 1) * 7}deg)`, zIndex: j === 1 ? 2 : 1 }}
                      />
                    ) : null;
                  })}
                </div>
                <h3 className="display mt-6 text-4xl">{l.name}</h3>
                <p className="mt-1 text-[14px] text-doom-bright">{l.tagline} · {l.slugs.length} titles</p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{l.blurb}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-doom transition-[width] duration-700" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="mono text-[12px] text-muted">{done}/{l.slugs.length}</span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-8 text-center">
          <Link href="/watch?list=all" className="text-[14px] text-muted underline underline-offset-4 hover:text-ink">Or see all {lists[3].slugs.length} titles →</Link>
        </p>
      </div>
    </section>
  );
}

export function DoomLatest() {
  const latest = [...doomCases].reverse().slice(0, 3);
  const backdrop = img(doomsday.backdrops?.[1] ?? null, "w1280");
  const glow = useSpotlight();
  return (
    <section className="relative overflow-hidden py-32" aria-labelledby="doom-h">
      {backdrop && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={backdrop} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ground),rgb(5_11_8/.7)_30%,rgb(5_11_8/.7)_70%,var(--ground))]" />
      <div className="relative mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono text-[12px] tracking-[0.25em] text-alarm">CASE FILE · VICTOR VON DOOM</p>
            <h2 id="doom-h" className="display mt-3 text-6xl md:text-8xl">Doom&apos;s latest moves</h2>
          </div>
          <Link href="/doom" className="glass inline-flex h-12 items-center rounded-full px-6 hover:text-doom-bright">All {doomCases.length} sightings →</Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {latest.map((c) => (
            <article key={c.no} onPointerMove={glow} className="spotlight glass-strong flex flex-col rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <span className="mono text-[12px] text-alarm">CASE {c.no}</span>
                <span className="mono text-[12px] text-muted">{c.date}</span>
              </div>
              <h3 className="display mt-4 text-3xl">{c.title}</h3>
              <p className="mt-1 text-[13px] text-doom-bright">{c.where}</p>
              <SpoilerText slug={c.titleSlug} as="p" className="serif mt-4 text-[16px] leading-relaxed text-ink/85">{c.shown}</SpoilerText>
              <div className="mt-auto pt-5"><SourceLine kind={c.source.kind} refText={c.source.ref} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TheFacts() {
  return (
    <section className="py-24" aria-labelledby="facts-h">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="glass-strong rounded-3xl p-8 md:p-10">
          <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">THE OFFICIAL WORD</p>
          <h2 id="facts-h" className="display mt-3 text-5xl md:text-7xl">What Marvel has said</h2>
          <blockquote className="serif mt-6 text-xl leading-relaxed md:text-2xl">&ldquo;{synopsis.excerpt}&rdquo;</blockquote>
          <div className="mt-4"><SourceLine kind="official" refText={synopsis.source.ref} url={synopsis.source.url} /></div>
          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line pt-3">
                <dt className="mono text-[11px] uppercase tracking-wider text-muted">{f.label}</dt>
                <dd className="mt-1 text-[16px]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="glass relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl p-10 text-center">
          <div className="portal pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25" aria-hidden="true" />
          <p className="mono text-[12px] tracking-[0.25em] text-muted">ONLY IN THEATERS</p>
          <p className="display text-7xl md:text-8xl">12.18.26</p>
          <Countdown />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={ticketsUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-full bg-doom px-6 font-semibold text-[#04110a] hover:bg-doom-bright">Get tickets ↗</a>
            <Link href="/trailers" className="glass inline-flex h-12 items-center rounded-full px-6 hover:text-doom-bright">Watch the trailers</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
