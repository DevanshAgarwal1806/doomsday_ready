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
import { primerChapters, primerFinale } from "@/data/primer";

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
        <p className="mono text-center text-[12px] tracking-[0.25em] text-doom-bright">BEFORE YOU SEE IT</p>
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
          <p className="mono text-[12px] tracking-[0.25em] text-muted">ONLY IN THEATERS · OUT NOW</p>
          <p className="display text-7xl md:text-8xl">12.18.26</p>
          <Countdown />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={ticketsUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-full bg-doom px-6 font-semibold text-[#04110a] hover:bg-doom-bright">Get tickets ↗</a>
            <Link href="/doomsday" className="glass inline-flex h-12 items-center rounded-full px-6 hover:text-doom-bright">Seen it? Spoilers →</Link>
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

/** For people who have never seen a Marvel film: points to the /new-here primer. */
export function NewHere() {
  const glow = useSpotlight();
  // Official Doomsday art: Doom with heroes from all three universes around him.
  const back = img("/6KDDoTq8Vq3HuQHULzuvPiCJbMI.jpg", "w1280");
  // Official portrait poster: Doom in front of a green stained-glass window.
  const portrait = img("/zhYu1P6AloNRVYS6O89sEEpruy1.jpg", "w780");
  const learn = [
    "Who the Avengers are, and why they split up",
    "What the Infinity Stones and the Snap were",
    "How one timeline became a multiverse",
    "The three teams Doomsday’s synopsis names",
    "Every Doom sighting so far",
  ];
  const facts: [string, string][] = [["12", "short chapters"], ["10", "minutes to read"], ["18", "years of story"], ["0", "fan theories"]];
  const all = [...primerChapters.map((c) => ({ title: c.title, when: c.when, poster: c.poster as string | null })), { ...primerFinale, poster: null }];
  const posterOf = (c: { poster: string | null }) => (c.poster ? img(tmdb(c.poster)?.poster, "w92") : img(doomsday.poster, "w92"));
  return (
    <section className="pb-24 pt-10 md:pt-16" aria-labelledby="newhere-h">
      <div className="mx-auto max-w-[1320px] px-6">
        <div onPointerMove={glow} className="spotlight glass-strong relative overflow-hidden rounded-3xl">
          {/* Wide official art on desktop; a portrait Doomsday poster on phones, where the wide one crops badly. */}
          <picture>
            <source media="(min-width: 1024px)" srcSet={back ?? undefined} />
            <img src={portrait ?? undefined} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top opacity-30 lg:object-[70%_30%] lg:opacity-40" />
          </picture>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(6_16_11/.55),#06100b_75%)] lg:bg-[linear-gradient(90deg,#06100b_34%,rgb(6_16_11/.7)_62%,rgb(6_16_11/.35))]" />

          <div className="relative grid gap-8 p-6 md:p-9 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <div className="flex flex-col">
              <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">NEW TO MARVEL?</p>
              <h2 id="newhere-h" className="display mt-2 text-5xl leading-[0.95] lg:text-[56px]">No time for 80 titles?</h2>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink/80">
                Doomsday pulls together heroes from three universes and eighteen years of films. Catch up here: what happened, who everyone is and why Doom matters, as a short illustrated story.
              </p>

              <dl className="mt-5 grid max-w-[480px] grid-cols-4 gap-2">
                {facts.map(([n, l]) => (
                  <div key={l} className="rounded-xl border border-white/10 bg-black/30 px-3 py-2.5">
                    <dt className="sr-only">{l}</dt>
                    <dd className="display text-[26px] leading-none text-doom-bright">{n}</dd>
                    <dd className="mt-1 text-[11px] leading-tight text-muted">{l}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 hidden grid-cols-2 gap-x-5 gap-y-1.5 md:grid">
                {learn.map((x) => (
                  <li key={x} className="flex items-start gap-2 text-[13.5px] leading-snug text-ink/85">
                    <svg width="14" height="14" viewBox="0 0 16 16" className="mt-[3px] shrink-0 text-doom-bright" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {x}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href="/new-here" className="group inline-flex items-center gap-2 rounded-full bg-doom px-6 py-3 font-medium text-black transition-colors hover:bg-doom-bright">
                  Read the story so far <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <span className="text-[13px] text-muted">Spoilers up to Doomsday, by design.</span>
              </div>
            </div>

            <div className="min-w-0">
              <p className="mono text-[11px] tracking-[0.2em] text-muted">THE CHAPTERS</p>
              {/* Phones: one swipeable row of posters */}
              <ol className="-mx-6 mt-3 flex gap-2 overflow-x-auto px-6 pb-1 lg:hidden" data-lenis-prevent-vertical>
                {all.map((c, i) => {
                  const p = posterOf(c);
                  return (
                    <li key={c.title} className="w-[84px] shrink-0">
                      <Link href={`/new-here#ch-${i + 1}`} className="block">
                        {p && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p} alt="" loading="lazy" className="h-[120px] w-[84px] rounded-lg object-cover ring-1 ring-white/10" />
                        )}
                        <span className="mono mt-1.5 block text-[10px] text-doom-bright">{String(i + 1).padStart(2, "0")}</span>
                        <span className="block text-[12px] leading-tight text-ink/85">{c.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
              {/* Desktop: compact two-column list */}
              <ol className="mt-3 hidden grid-cols-2 gap-1.5 lg:grid">
                {all.map((c, i) => {
                  const p = posterOf(c);
                  return (
                    <li key={c.title}>
                      <Link href={`/new-here#ch-${i + 1}`} className="group flex items-center gap-2.5 rounded-lg border border-white/[.06] bg-black/35 p-1.5 pr-2.5 backdrop-blur transition hover:border-doom/40 hover:bg-black/50">
                        {p && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p} alt="" loading="lazy" className="h-10 w-7 shrink-0 rounded object-cover" />
                        )}
                        <span className="min-w-0">
                          <span className="mono block text-[9.5px] tracking-[0.12em] text-doom-bright">{String(i + 1).padStart(2, "0")} · {c.when.replace(" (in the story)", "")}</span>
                          <span className="block truncate text-[13px] text-ink/90 group-hover:text-ink">{c.title}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
