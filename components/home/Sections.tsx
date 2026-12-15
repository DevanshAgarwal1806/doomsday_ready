"use client";

import Link from "next/link";
import { lists } from "@/data/watchlists";
import { doomCases } from "@/data/doom";
import { facts, synopsis, ticketsUrl } from "@/data/facts";
import { useWatch } from "@/components/providers/Providers";
import { tmdb, img, doomsday } from "@/lib/tmdb";
import { SourceLine, Stamp } from "@/components/Stamp";
import { SpoilerText } from "@/components/SpoilerText";
import { Countdown } from "@/components/Countdown";
import { Planet } from "@/components/multiverse/Map";
import { characters } from "@/data/characters";
import { earths, earthBy } from "@/data/earths";
import { profileFor } from "@/lib/people";
import type { EarthKey } from "@/data/types";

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

/** Signposts to the two deep-dive sections people miss: the multiverse map and the character files. */
export function Explore() {
  const glow = useSpotlight();
  const faces = ["doctor-doom", "steve-rogers", "thor", "shuri", "reed-richards", "yelena-belova", "loki", "professor-x", "magneto", "sam-wilson"]
    .map((s) => characters.find((c) => c.slug === s))
    .filter((c): c is (typeof characters)[number] => !!c);
  const worlds: { k: EarthKey; x: number; y: number; s: number }[] = [
    { k: "616", x: 50, y: 52, s: 34 },
    { k: "828", x: 82, y: 26, s: 17 },
    { k: "838", x: 18, y: 28, s: 15 },
    { k: "10005", x: 80, y: 80, s: 18 },
    { k: "raimi", x: 16, y: 78, s: 12 },
  ];
  return (
    <section className="py-24" aria-labelledby="explore-h">
      <div className="mx-auto max-w-[1320px] px-6">
        <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">OPEN THE DOSSIER</p>
        <h2 id="explore-h" className="display mt-3 text-6xl md:text-7xl">Know the worlds. Know the players.</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Link href="/multiverse" onPointerMove={glow} className="spotlight glass-strong group relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl">
            <div className="relative h-64 overflow-hidden bg-[radial-gradient(ellipse_at_center,#0c1f16,#030806_70%)]">
              <div className="starfield absolute inset-0" aria-hidden="true" />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {worlds.slice(1).map((w) => (
                  <path key={w.k} d={`M 50 52 Q ${(50 + w.x) / 2 + 6} ${(52 + w.y) / 2 - 6} ${w.x} ${w.y}`} fill="none" stroke="rgb(127 240 170 / .35)" strokeDasharray="1 1.4" className="flow" vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              {worlds.map((w) => (
                <span key={w.k} className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 group-hover:scale-110" style={{ left: `${w.x}%`, top: `${w.y}%`, width: `${w.s}%` }}>
                  <Planet k={w.k} size="100%" active={w.k === "616"} />
                </span>
              ))}
            </div>
            <div className="flex flex-1 flex-col p-7 md:p-8">
              <p className="mono text-[11px] tracking-[0.2em] text-muted">THE MULTIVERSE · {earths.length} WORLDS</p>
              <h3 className="display mt-2 text-5xl">Which Earth is which?</h3>
              <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-muted">
                Earth-616, 828, 838, 10005 and the rest: what happened in each one, who lives there, and every time two of them have crossed on screen.
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium text-doom-bright">Explore the map <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </div>
          </Link>

          <Link href="/characters" onPointerMove={glow} className="spotlight glass-strong group relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl">
            <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#13261b,#030806_70%)]">
              <div className="grid grid-cols-5 gap-3 p-6">
                {faces.map((c, i) => {
                  const p = img(profileFor(c.actor), "w185");
                  return (
                    <span
                      key={c.slug}
                      className="relative block h-16 w-16 overflow-hidden rounded-full ring-2 transition-transform duration-500 group-hover:-translate-y-1 md:h-20 md:w-20"
                      style={{ transitionDelay: `${i * 30}ms`, ["--tw-ring-color" as string]: earthBy[c.earth]?.color.atmosphere + "aa" }}
                      title={c.alias ?? c.name}
                    >
                      {p && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p} alt="" loading="lazy" className="h-full w-full object-cover" />
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7 md:p-8">
              <p className="mono text-[11px] tracking-[0.2em] text-muted">CHARACTER FILES · {characters.length} PEOPLE</p>
              <h3 className="display mt-2 text-5xl">Who&apos;s who in Doomsday</h3>
              <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-muted">
                Everyone in Disney&apos;s official cast with a past on screen: their backstory, powers, home universe and every appearance, from Doom to the X-Men.
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium text-doom-bright">Open the files <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** For people who've never seen a Marvel film: points to the /new-here primer. */
export function NewHere() {
  const glow = useSpotlight();
  const stoneColors = ["#4f8dff", "#ffd23f", "#ff4d4d", "#b067ff", "#3ee07a", "#ff9a3c"];
  const steps = ["Heroes, one at a time", "The Avengers assemble", "Six stones", "The Snap", "Time breaks open", "Enter Doom"];
  const back = img(tmdb("avengers-infinity-war")?.backdrop, "w1280");
  return (
    <section className="pb-24" aria-labelledby="newhere-h">
      <div className="mx-auto max-w-[1320px] px-6">
        <Link href="/new-here" onPointerMove={glow} className="spotlight glass-strong group relative grid overflow-hidden rounded-3xl lg:grid-cols-[1.1fr_1fr]">
          {back && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={back} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[.14] transition-opacity duration-700 group-hover:opacity-25" />
          )}
          <div className="relative p-8 md:p-12">
            <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">NEW TO MARVEL?</p>
            <h2 id="newhere-h" className="display mt-3 text-5xl md:text-7xl">No time for 80 titles?</h2>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted">
              Read the whole story before Doomsday in twelve short chapters, with pictures: the Avengers, the Infinity Stones, the Snap, the multiverse, and Doom. About ten minutes.
            </p>
            <div className="mt-6 flex gap-3" aria-hidden="true">
              {stoneColors.map((c, i) => (
                <span key={c} className="block h-5 w-5 rotate-45 rounded-[5px] transition-transform duration-500 group-hover:-translate-y-1" style={{ background: `radial-gradient(circle at 30% 30%, #fff8, ${c} 50%)`, boxShadow: `0 0 14px ${c}88`, transitionDelay: `${i * 50}ms` }} />
              ))}
            </div>
            <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-doom px-6 py-3 font-medium text-black transition-colors group-hover:bg-doom-bright">Read the story so far <span className="transition-transform group-hover:translate-x-1">→</span></span>
          </div>
          <ol className="relative hidden flex-col justify-center gap-2 p-8 md:p-12 lg:flex">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-xl border border-white/5 bg-black/30 px-4 py-3 backdrop-blur transition-transform duration-500 group-hover:translate-x-1" style={{ transitionDelay: `${i * 40}ms` }}>
                <span className="mono text-[11px] text-doom-bright">{String([1, 2, 3, 5, 7, 11][i]).padStart(2, "0")}</span>
                <span className="text-[15px] text-ink/90">{s}</span>
              </li>
            ))}
            <li className="px-4 pt-1 text-[13px] text-muted">…and six more chapters</li>
          </ol>
        </Link>
      </div>
    </section>
  );
}
