"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SpoilerText } from "@/components/SpoilerText";
import { tmdb, img } from "@/lib/tmdb";
import { profileFor } from "@/lib/people";
import { titles } from "@/data/titles";
import { characters } from "@/data/characters";
import { earthBy } from "@/data/earths";
import { doomCases } from "@/data/doom";
import { synopsis } from "@/data/facts";
import { Planet } from "@/components/multiverse/Map";
import { SourceLine } from "@/components/Stamp";
import { Countdown } from "@/components/Countdown";
import type { EarthKey } from "@/data/types";
import { chapterMeta } from "@/data/primer";

/* ---------- small helpers ---------- */

/** True once the element has scrolled into view (stays true). */
function useInView<T extends HTMLElement>(margin = "-15% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

const titleName = (slug: string) => titles.find((t) => t.slug === slug)?.title ?? slug;
const yearOf = (slug: string) => titles.find((t) => t.slug === slug)?.released?.slice(0, 4) ?? "";

function Face({ actor, label, sub, size = 72, gone = false, delay = 0, ring }: { actor: string; label: string; sub?: string; size?: number; gone?: boolean; delay?: number; ring?: string }) {
  const p = img(profileFor(actor), "w185");
  return (
    <figure className="flex flex-col items-center gap-2 text-center" style={{ width: size + 24 }}>
      <span
        className={`dust relative block overflow-hidden rounded-full ring-2 ${gone ? "is-gone" : ""}`}
        style={{ width: size, height: size, transitionDelay: `${delay}ms`, ["--tw-ring-color" as string]: ring ?? "rgb(255 255 255 / .15)" }}
      >
        {p && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p} alt="" loading="lazy" className="h-full w-full object-cover" />
        )}
      </span>
      <figcaption className={`text-[12px] leading-tight transition-colors duration-700 ${gone ? "text-muted line-through" : "text-ink/90"}`} style={{ transitionDelay: `${delay}ms` }}>
        {label}
        {sub && <span className="block text-[11px] text-muted no-underline">{sub}</span>}
      </figcaption>
    </figure>
  );
}

function SeenIn({ slugs }: { slugs: string[] }) {
  return (
    <div className="mt-6">
      <p className="mono text-[11px] tracking-[0.2em] text-muted">WHERE YOU SEE IT</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {slugs.map((s) => {
          const p = img(tmdb(s)?.poster, "w92");
          return (
            <li key={s}>
              <Link href={`/library/${s}`} className="flex items-center gap-2 rounded-lg bg-white/[.05] py-1 pl-1 pr-3 text-[13px] transition-colors hover:bg-white/10">
                {p && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p} alt="" loading="lazy" className="h-9 w-6 rounded object-cover" />
                )}
                <span>{titleName(s)} <span className="text-muted">{yearOf(s)}</span></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- chapter visuals ---------- */

function PosterFan({ slugs }: { slugs: string[] }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="relative mx-auto h-[340px] w-full max-w-[520px]">
      {slugs.map((s, i) => {
        const p = img(tmdb(s)?.poster, "w342");
        const mid = (slugs.length - 1) / 2;
        return p ? (
          <figure
            key={s}
            className="absolute top-6 w-[38%] transition-all duration-1000 ease-out"
            style={{
              left: `${31 + (i - mid) * 20}%`,
              transform: seen ? `rotate(${(i - mid) * 8}deg) translateY(${Math.abs(i - mid) * 14}px)` : "rotate(0deg) translateY(40px)",
              opacity: seen ? 1 : 0,
              transitionDelay: `${i * 120}ms`,
              zIndex: 10 - Math.abs(Math.round(i - mid)),
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p} alt={titleName(s)} loading="lazy" className="w-full rounded-xl shadow-2xl ring-1 ring-white/10" />
            <figcaption className="mono mt-2 text-center text-[11px] text-muted">{yearOf(s)}</figcaption>
          </figure>
        ) : null;
      })}
    </div>
  );
}

function Assemble() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const team = [
    ["Robert Downey Jr.", "Iron Man"], ["Chris Evans", "Captain America"], ["Chris Hemsworth", "Thor"],
    ["Mark Ruffalo", "Hulk"], ["Scarlett Johansson", "Black Widow"], ["Jeremy Renner", "Hawkeye"],
  ];
  const back = img(tmdb("the-avengers")?.backdrop, "w1280");
  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl border border-line">
      {back && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={back} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050b08] via-[#050b08]/70 to-transparent" />
      <div className="relative grid grid-cols-3 gap-y-6 p-8 sm:p-10">
        {team.map(([a, l], i) => (
          <div key={a} className="flex justify-center transition-all duration-700" style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(24px) scale(.9)", transitionDelay: `${i * 110}ms` }}>
            <Face actor={a} label={l} size={84} />
          </div>
        ))}
      </div>
      <p className="relative pb-6 text-center mono text-[11px] tracking-[0.2em] text-muted">NEW YORK, 2012</p>
    </div>
  );
}

const stones = [
  { name: "Space", color: "#4f8dff", where: "Inside the Tesseract, a glowing blue cube.", slug: "captain-america-the-first-avenger" },
  { name: "Mind", color: "#ffd23f", where: "In Loki's sceptre, and later in Vision's forehead.", slug: "the-avengers" },
  { name: "Reality", color: "#ff4d4d", where: "A red, liquid force called the Aether.", slug: "thor-the-dark-world" },
  { name: "Power", color: "#b067ff", where: "Locked inside a metal sphere, the Orb.", slug: "guardians-of-the-galaxy" },
  { name: "Time", color: "#3ee07a", where: "Inside the Eye of Agamotto, worn by Doctor Strange.", slug: "doctor-strange" },
  { name: "Soul", color: "#ff9a3c", where: "Hidden on the planet Vormir. Taking it costs the life of someone you love.", slug: "avengers-infinity-war" },
];

function Stones() {
  const [on, setOn] = useState(0);
  const s = stones[on];
  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex flex-wrap justify-center gap-4 sm:gap-5" role="tablist" aria-label="The six Infinity Stones">
        {stones.map((x, i) => (
          <button
            key={x.name}
            role="tab"
            aria-selected={i === on}
            onClick={() => setOn(i)}
            className="group flex flex-col items-center gap-3"
          >
            <span
              className="block h-11 w-11 rounded-[10px] transition-all duration-500 sm:h-12 sm:w-12"
              style={{
                background: `radial-gradient(circle at 30% 30%, #fff8, ${x.color} 45%, ${x.color}55 100%)`,
                boxShadow: i === on ? `0 0 34px 8px ${x.color}99` : `0 0 12px 1px ${x.color}44`,
                transform: `rotate(45deg) scale(${i === on ? 1.15 : 0.9})`,
                opacity: i === on ? 1 : 0.6,
              }}
            />
            <span className={`mono text-[11px] tracking-widest ${i === on ? "text-ink" : "text-muted group-hover:text-ink"}`}>{x.name.toUpperCase()}</span>
          </button>
        ))}
      </div>
      <div key={s.name} className="primer-pop mt-8 flex items-center gap-5 rounded-2xl bg-black/30 p-5">
        {img(tmdb(s.slug)?.poster, "w154") && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img(tmdb(s.slug)?.poster, "w154")!} alt="" className="h-24 w-16 shrink-0 rounded-md object-cover" />
        )}
        <div>
          <p className="display text-3xl" style={{ color: s.color }}>The {s.name} Stone</p>
          <p className="mt-1 text-[15px] text-ink/85">{s.where}</p>
          <Link href={`/library/${s.slug}`} className="mt-2 inline-block text-[13px] text-muted underline underline-offset-4 hover:text-ink">First seen in {titleName(s.slug)} →</Link>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] text-muted">Tap a stone.</p>
    </div>
  );
}

function Split() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const tony = [["Robert Downey Jr.", "Iron Man"], ["Scarlett Johansson", "Black Widow"], ["Don Cheadle", "War Machine"], ["Chadwick Boseman", "Black Panther"], ["Paul Bettany", "Vision"], ["Tom Holland", "Spider-Man"]];
  const steve = [["Chris Evans", "Captain America"], ["Sebastian Stan", "Bucky"], ["Anthony Mackie", "Falcon"], ["Jeremy Renner", "Hawkeye"], ["Elizabeth Olsen", "Scarlet Witch"], ["Paul Rudd", "Ant-Man"]];
  const side = (list: string[][], from: number, label: string, color: string) => (
    <div className="flex-1 rounded-3xl p-5 sm:p-6" style={{ background: `linear-gradient(${from > 0 ? 260 : 100}deg, ${color}26, transparent)` }}>
      <p className="mono text-center text-[11px] tracking-[0.2em]" style={{ color }}>{label}</p>
      <div className="mt-4 grid grid-cols-3 gap-y-4">
        {list.map(([a, l], i) => (
          <div key={a} className="flex justify-center transition-all duration-700" style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : `translateX(${from * 40}px)`, transitionDelay: `${i * 80}ms` }}>
            <Face actor={a} label={l} size={56} ring={color + "aa"} />
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div ref={ref} className="relative flex flex-col gap-4 sm:flex-row">
      {side(tony, -1, "SIGNED THE ACCORDS", "#ff6b5a")}
      <span className="display absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-[#07110c] px-3 py-1.5 text-2xl sm:block">VS</span>
      {side(steve, 1, "REFUSED", "#5fa8ff")}
    </div>
  );
}

function Snap() {
  const [ref, seen] = useInView<HTMLDivElement>("-30% 0px");
  const [run, setRun] = useState(0);
  const [snapped, setSnapped] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setSnapped(true), run ? 2000 : 900);
    return () => clearTimeout(t);
  }, [seen, run]);
  const people: [string, string, boolean][] = [
    ["Robert Downey Jr.", "Tony Stark", false], ["Benedict Cumberbatch", "Doctor Strange", true], ["Chris Evans", "Steve Rogers", false],
    ["Sebastian Stan", "Bucky Barnes", true], ["Chris Hemsworth", "Thor", false], ["Tom Holland", "Peter Parker", true],
    ["Scarlett Johansson", "Natasha Romanoff", false], ["Chadwick Boseman", "T'Challa", true], ["Mark Ruffalo", "Bruce Banner", false],
    ["Anthony Mackie", "Sam Wilson", true], ["Don Cheadle", "Rhodey", false], ["Elizabeth Olsen", "Wanda Maximoff", true],
  ];
  const gone = people.filter((p) => p[2]).length;
  return (
    <div ref={ref} className="glass-strong rounded-3xl p-6 sm:p-8">
      <div className="grid grid-cols-3 gap-y-5 sm:grid-cols-4">
        {people.map(([a, l, g], i) => (
          <div key={a} className="flex justify-center">
            <Face actor={a} label={l} size={64} gone={snapped && g} delay={g ? (i % 5) * 180 : 0} />
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-[14px] text-muted">
          {snapped ? <><span className="text-ink">{gone} of these {people.length}</span> turn to dust. Across the universe, half of all life.</> : "Thanos snaps his fingers…"}
        </p>
        <button
          onClick={() => { setSnapped(false); setRun((r) => r + 1); }}
          className="shrink-0 rounded-full border border-line px-4 py-2 text-[13px] text-ink/85 transition-colors hover:border-doom hover:text-ink"
        >
          ↺ Replay
        </button>
      </div>
    </div>
  );
}

function ShieldPass() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <Face actor="Chris Evans" label="Steve Rogers" sub="an old man now" size={96} />
        <div className="relative h-24 flex-1">
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/20" />
          <svg
            viewBox="0 0 100 100"
            className="absolute top-1/2 h-20 w-20 transition-all duration-[1600ms] ease-[cubic-bezier(.3,.7,.2,1)]"
            style={{ left: seen ? "calc(100% - 5rem)" : "0%", transform: `translateY(-50%) rotate(${seen ? 720 : 0}deg)` }}
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="48" fill="#c8102e" />
            <circle cx="50" cy="50" r="38" fill="#f4f4f4" />
            <circle cx="50" cy="50" r="28" fill="#c8102e" />
            <circle cx="50" cy="50" r="18" fill="#1d4fb8" />
            <polygon points="50,34 54,46 66,46 56,53 60,65 50,58 40,65 44,53 34,46 46,46" fill="#f4f4f4" />
          </svg>
        </div>
        <Face actor="Anthony Mackie" label="Sam Wilson" sub="the new Captain America" size={96} />
      </div>
      <p className="mt-6 text-center text-[14px] text-muted">The end of Endgame: Steve hands Sam the shield.</p>
    </div>
  );
}

function Branches() {
  const [ref, seen] = useInView<HTMLDivElement>("-25% 0px");
  const paths = [
    "M 300 120 C 360 120, 380 40, 470 30",
    "M 300 120 C 360 120, 380 70, 470 66",
    "M 300 120 C 360 120, 390 100, 470 100",
    "M 300 120 C 360 120, 390 140, 470 140",
    "M 300 120 C 360 120, 380 172, 470 176",
    "M 300 120 C 360 120, 380 205, 470 212",
  ];
  return (
    <div ref={ref} className="glass-strong rounded-3xl p-6 sm:p-8">
      <svg viewBox="0 0 500 240" className="w-full" aria-label="One timeline splitting into many">
        <line x1="20" y1="120" x2="300" y2="120" stroke="#7ff0aa" strokeWidth="3" className="draw" style={{ strokeDasharray: 300, strokeDashoffset: seen ? 0 : 300, transition: "stroke-dashoffset 1.2s ease-out" }} />
        <text x="24" y="106" className="mono" fill="#9fb3a8" fontSize="11">THE SACRED TIMELINE</text>
        <circle cx="300" cy="120" r="7" fill="#ff9a3c" style={{ opacity: seen ? 1 : 0, transition: "opacity .4s 1.1s" }} />
        <text x="310" y="152" textAnchor="end" fill="#ffb877" fontSize="11" className="mono" style={{ opacity: seen ? 1 : 0, transition: "opacity .4s 1.2s" }}>He Who Remains dies</text>
        {paths.map((d, i) => (
          <path key={d} d={d} fill="none" stroke="#7ff0aa" strokeOpacity={0.75} strokeWidth="2" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: seen ? 0 : 1, transition: `stroke-dashoffset 1s ease-out ${1.3 + i * 0.12}s` }} />
        ))}
        <text x="478" y="124" fill="#9fb3a8" fontSize="11" className="mono" style={{ opacity: seen ? 1 : 0, transition: "opacity .5s 2.2s" }}>∞</text>
      </svg>
      <div className="mt-4 flex justify-center gap-6">
        <Face actor="Tom Hiddleston" label="Loki" size={64} ring="#3ee07a99" />
        <Face actor="Sophia Di Martino" label="Sylvie" sub="a Loki variant" size={64} ring="#3ee07a99" />
        <Face actor="Owen Wilson" label="Mobius" sub="TVA agent" size={64} />
      </div>
    </div>
  );
}

function Spiders() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const three: [string, string, EarthKey][] = [["Tobey Maguire", "Peter Parker", "raimi"], ["Tom Holland", "Peter Parker", "616"], ["Andrew Garfield", "Peter Parker", "webb"]];
  return (
    <div ref={ref} className="glass-strong rounded-3xl p-6 sm:p-8">
      <div className="flex items-end justify-center gap-2 sm:gap-6">
        {three.map(([a, l, k], i) => {
          const e = earthBy[k]!;
          return (
            <div key={a} className="flex flex-col items-center transition-all duration-700" style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : `translateX(${(i - 1) * -60}px)`, transitionDelay: `${i * 150}ms` }}>
              <Face actor={a} label={l} sub={a} size={i === 1 ? 108 : 84} ring={e.color.atmosphere} />
              <span className="mono mt-2 rounded-full border px-2.5 py-0.5 text-[10px]" style={{ borderColor: e.color.atmosphere + "77", color: e.color.atmosphere }}>{e.code}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-8 flex items-center gap-5 border-t border-line pt-6">
        <Face actor="Xochitl Gomez" label="America Chavez" size={64} ring="#b98cff" />
        <p className="text-[14px] leading-relaxed text-muted">In <em className="text-ink/90">Multiverse of Madness</em>, America Chavez can punch holes between universes. She and Strange fall into <span style={{ color: earthBy["838"]?.color.atmosphere }}>Earth-838</span>, where they learn what an incursion is.</p>
      </div>
    </div>
  );
}

function Teams() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const groups: { label: string; color: string; slugs: string[] }[] = [
    { label: "THE AVENGERS", color: "#5fa8ff", slugs: ["sam-wilson", "joaquin-torres", "thor", "shang-chi", "scott-lang"] },
    { label: "THE NEW AVENGERS", color: "#e9b44c", slugs: ["yelena-belova", "bucky-barnes", "red-guardian", "john-walker", "ghost", "bob-sentry"] },
    { label: "THE WAKANDANS", color: "#b98cff", slugs: ["shuri", "mbaku"] },
  ];
  return (
    <div ref={ref} className="flex flex-col gap-4">
      {groups.map((g, gi) => (
        <div key={g.label} className="glass-strong rounded-3xl p-5 transition-all duration-700 sm:p-6" style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(30px)", transitionDelay: `${gi * 150}ms` }}>
          <p className="mono text-[11px] tracking-[0.2em]" style={{ color: g.color }}>{g.label}</p>
          <div className="mt-3 flex flex-wrap gap-x-1 gap-y-3">
            {g.slugs.map((s) => {
              const c = characters.find((x) => x.slug === s);
              return c ? (
                <Link key={s} href={`/characters/${s}`} className="transition-transform hover:-translate-y-0.5">
                  <Face actor={c.actor} label={c.alias && c.alias !== "Shaun" ? c.alias : c.name} size={56} ring={g.color + "88"} />
                </Link>
              ) : null;
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Worlds() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const worlds: { k: EarthKey; group: string; label: string }[] = [
    { k: "828", group: "fantastic-four", label: "The Fantastic Four's world" },
    { k: "10005", group: "x-men", label: "The X-Men films' world" },
  ];
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-2">
      {worlds.map((w, i) => {
        const e = earthBy[w.k]!;
        const team = characters.filter((c) => c.group === w.group && c.earth === w.k);
        return (
          <Link key={w.k} href="/multiverse" className="glass-strong group flex flex-col items-center rounded-3xl p-6 transition-all duration-700" style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateY(30px)", transitionDelay: `${i * 150}ms` }}>
            <div className="w-28 transition-transform duration-700 group-hover:scale-105"><Planet k={w.k} size="100%" active /></div>
            <p className="display mt-4 text-3xl" style={{ color: e.color.atmosphere }}>{e.code}</p>
            <p className="text-[13px] text-muted">{w.label}</p>
            <div className="mt-4 grid grid-cols-2 justify-items-center gap-y-3">
              {team.map((c) => <Face key={c.slug} actor={c.actor} label={c.alias ?? c.name} size={52} ring={e.color.atmosphere + "88"} />)}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

const DOOM_ART = "/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg";

function DoomFile() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl border border-doom/30 bg-[#050b08]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(DOOM_ART, "w780")!} alt="" loading="lazy" className="absolute right-[-20%] top-0 h-full w-auto max-w-none opacity-30 [mask-image:linear-gradient(90deg,transparent,black_60%)]" />
      <ol className="relative flex flex-col gap-1 p-6 sm:p-8">
        {doomCases.map((c, i) => (
          <li key={c.no} className="transition-all duration-500" style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateX(-20px)", transitionDelay: `${i * 90}ms` }}>
            <Link href="/doom" className="flex items-baseline gap-4 rounded-xl px-3 py-2 transition-colors hover:bg-white/5">
              <span className="mono text-[11px] text-doom-bright">CASE {c.no}</span>
              <span>
                <span className="block text-[15px] text-ink">{c.title}</span>
                <span className="block text-[12px] text-muted">{c.where}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- chapters ---------- */

type Chapter = { id: string; when: string; title: string; body: React.ReactNode; visual: React.ReactNode; seen: string[]; src: string };

const chapters: Chapter[] = [
  {
    ...chapterMeta("heroes"),
    body: <>
      <p>It starts small. Billionaire Tony Stark builds an armoured suit and tells the world, “I am Iron Man.” Bruce Banner turns into the Hulk when he gets angry. Thor, a god from the realm of Asgard, is banished to Earth. Steve Rogers, a frail young man in World War II, is turned into a super-soldier, Captain America, then frozen in ice and wakes up almost 70 years later.</p>
      <p>Each gets his own film. And in the scenes after the credits, Nick Fury of the spy agency S.H.I.E.L.D. keeps turning up to talk about something he calls the Avengers Initiative.</p>
    </>,
    visual: <PosterFan slugs={["iron-man", "the-incredible-hulk", "thor", "captain-america-the-first-avenger"]} />,
    seen: ["iron-man", "thor", "captain-america-the-first-avenger"], src: "Iron Man (2008) to Captain America: The First Avenger (2011)",
  },
  {
    ...chapterMeta("assemble"),
    body: <>
      <p>Thor’s adopted brother Loki, the god of mischief, steals the Tesseract, a cube of unlimited energy. He uses it to open a hole in the sky above New York and lets an alien army through.</p>
      <p>Fury pulls six very different people into one team to stop him. They barely get along, but they win. This is the team everything else grows out of.</p>
    </>,
    visual: <Assemble />,
    seen: ["the-avengers"], src: "The Avengers (2012)",
  },
  {
    ...chapterMeta("stones"),
    body: <>
      <p>That cube turns out to hold one of six Infinity Stones. Each controls one part of existence: space, mind, reality, power, time and soul. Film after film, another one turns up.</p>
      <p>Watching all of it is Thanos, a warlord from space. His plan: collect all six in a golden gauntlet and, with a snap of his fingers, wipe out half of all life in the universe.</p>
    </>,
    visual: <Stones />,
    seen: ["the-avengers", "guardians-of-the-galaxy", "doctor-strange"], src: "The Infinity Saga (2011–2018)",
  },
  {
    ...chapterMeta("split"),
    body: <>
      <p>After the Avengers’ battles leave cities in ruins, the world’s governments want them under United Nations control. Tony agrees to sign the Sokovia Accords. Steve refuses.</p>
      <p>When his oldest friend, Bucky Barnes, brainwashed for decades into the assassin called the Winter Soldier, is blamed for a bombing, Steve protects him. The Avengers end up fighting each other, and the team falls apart.</p>
    </>,
    visual: <Split />,
    seen: ["captain-america-the-winter-soldier", "captain-america-civil-war"], src: "Captain America: Civil War (2016)",
  },
  {
    ...chapterMeta("snap"),
    body: <>
      <p>Thanos comes for the stones, and the scattered heroes can’t stop him. He gets all six and snaps his fingers.</p>
      <p>Half of all living things turn to dust, heroes included. The film ends with Thanos watching a sunrise, his work done. For audiences in 2018, that was the cliffhanger.</p>
    </>,
    visual: <Snap />,
    seen: ["avengers-infinity-war"], src: "Avengers: Infinity War (2018)",
  },
  {
    ...chapterMeta("endgame"),
    body: <>
      <p>Five years later, Scott Lang (Ant-Man) escapes the Quantum Realm, and the survivors realise they can use it to travel in time. They go back into their own past to borrow the stones, and Bruce Banner snaps everyone back. People call the vanishing and the return “the Blip.”</p>
      <p>It costs them. Natasha Romanoff gives her life for the Soul Stone. Tony Stark makes the final snap that destroys Thanos and his army, and it kills him. Steve returns the stones, stays in the past to live a life with Peggy Carter, and comes back an old man to hand his shield to Sam Wilson.</p>
    </>,
    visual: <ShieldPass />,
    seen: ["avengers-endgame", "the-falcon-and-the-winter-soldier"], src: "Avengers: Endgame (2019)",
  },
  {
    ...chapterMeta("branches"),
    body: <>
      <p>During the time heist, a version of Loki from 2012 escapes with the Tesseract. He’s arrested by the Time Variance Authority (TVA), an agency outside time that keeps one “Sacred Timeline” and erases any branch that splits off. People like this Loki, who drift off the path, they call variants.</p>
      <p>Loki and Sylvie, another variant of him, find the man running the TVA, He Who Remains. Sylvie kills him, and the single timeline splits into endless branches: a multiverse. In the end, Loki takes a seat at the end of time to hold them all together.</p>
    </>,
    visual: <Branches />,
    seen: ["loki"], src: "Loki (2021–2023)",
  },
  {
    ...chapterMeta("multiverse"),
    body: <>
      <p>Peter Parker (Spider-Man) asks Doctor Strange for a spell to make the world forget he is Spider-Man. It goes wrong, and villains from other universes come through, followed by two other Peter Parkers. In earlier films, they were the stars of their own Spider-Man series.</p>
      <p>To fix it, Strange makes the whole world forget Peter Parker ever existed. Soon after, Strange learns about incursions, which happen when two universes collide and one is destroyed.</p>
    </>,
    visual: <Spiders />,
    seen: ["spider-man-no-way-home", "doctor-strange-multiverse-of-madness"], src: "Spider-Man: No Way Home (2021); Multiverse of Madness (2022)",
  },
  {
    ...chapterMeta("teams"),
    body: <>
      <p>A new generation steps up. Sam Wilson takes the name Captain America. After T’Challa’s death, his sister Shuri becomes Black Panther and protects Wakanda.</p>
      <p>A group of misfits led by Yelena Belova, Natasha’s sister, gets thrown together as the Thunderbolts. By the end of their film, they are announced to the world as the New Avengers. Doomsday’s official synopsis names all three groups.</p>
    </>,
    visual: <Teams />,
    seen: ["black-panther-wakanda-forever", "captain-america-brave-new-world", "thunderbolts"], src: "Wakanda Forever (2022); Brave New World, Thunderbolts* (2025)",
  },
  {
    ...chapterMeta("worlds"),
    body: <>
      <p>Two other universes from Marvel’s films now matter. Earth-10005 is the world of the old X-Men films, from <em>X-Men</em> (2000) onward. <em>Deadpool &amp; Wolverine</em> names it, and the TVA calls it a universe in danger of dying.</p>
      <p>Earth-828 is a retro-futurist world where the Fantastic Four are the only heroes. In <em>First Steps</em>, they save it from the planet-eater Galactus. Heroes from both worlds are in Doomsday’s official cast.</p>
    </>,
    visual: <Worlds />,
    seen: ["x-men", "deadpool-and-wolverine", "the-fantastic-four-first-steps"], src: "Deadpool & Wolverine (2024); The Fantastic Four: First Steps (2025)",
  },
  {
    ...chapterMeta("doom"),
    body: <>
      <p>Victor von Doom, the Fantastic Four’s great enemy in the comics, is played by Robert Downey Jr., the same actor who played Tony Stark. Marvel announced it officially.</p>
      <p>On screen, he has so far been glimpsed only in post-credit scenes and short new scenes, and some scenes only hint at him. Here is every clue so far. Tap one for the full case file.</p>
    </>,
    visual: <DoomFile />,
    seen: ["the-fantastic-four-first-steps", "avengers-endgame-encore", "visionquest"], src: "First Steps (2025); Endgame Encore, VisionQuest, Brand New Day (2026)",
  },
];

/* ---------- page ---------- */

export function Primer() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const all = [...chapters.map((c) => c.title), "Doomsday"];

  return (
    <>
      {/* chapter rail */}
      <nav aria-label="Chapters" className="sticky top-[88px] z-30 mx-auto mt-10 max-w-[1320px] px-6">
        <div className="glass-strong flex items-center gap-3 overflow-x-auto rounded-full !bg-[#0a1610]/90 px-4 py-2 backdrop-blur-xl" data-lenis-prevent-vertical>
          <span className="mono shrink-0 text-[11px] text-muted">CH {String(active + 1).padStart(2, "0")}/{all.length}</span>
          <div className="flex flex-1 gap-1">
            {all.map((t, i) => (
              <a key={t} href={`#ch-${i + 1}`} title={t} aria-label={`Chapter ${i + 1}: ${t}`} className="group flex-1 py-2">
                <span className={`block h-1 min-w-4 rounded-full transition-colors duration-500 ${i <= active ? "bg-doom-bright" : "bg-white/15 group-hover:bg-white/30"}`} />
              </a>
            ))}
          </div>
          <span className="hidden shrink-0 truncate text-[13px] text-ink/85 md:block md:w-56">{all[active]}</span>
        </div>
      </nav>

      <div className="mx-auto max-w-[1320px] px-6">
        {chapters.map((c, i) => (
          <section
            key={c.id}
            id={`ch-${i + 1}`}
            data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className="grid scroll-mt-40 items-center gap-10 border-b border-line py-20 lg:grid-cols-2 lg:gap-16 lg:py-28"
            aria-labelledby={`ch-${i + 1}-h`}
          >
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="mono text-[12px] tracking-[0.2em] text-doom-bright">CHAPTER {String(i + 1).padStart(2, "0")} · {c.when}</p>
              <h2 id={`ch-${i + 1}-h`} className="display mt-3 text-5xl md:text-6xl">{c.title}</h2>
              <div className="serif mt-5 flex max-w-[56ch] flex-col gap-4 text-[17px] leading-relaxed text-ink/85">{c.body}</div>
              <SeenIn slugs={c.seen} />
              <div className="mt-5"><SourceLine kind="onscreen" refText={c.src} /></div>
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}>{c.visual}</div>
          </section>
        ))}

        {/* finale */}
        <section
          id={`ch-${all.length}`}
          data-i={all.length - 1}
          ref={(el) => { refs.current[all.length - 1] = el; }}
          className="scroll-mt-40 py-24 text-center"
          aria-labelledby="finale-h"
        >
          <p className="mono text-[12px] tracking-[0.2em] text-doom-bright">CHAPTER {all.length} · DECEMBER 18, 2026</p>
          <h2 id="finale-h" className="display mx-auto mt-3 max-w-[14ch] text-6xl md:text-8xl">Avengers: Doomsday</h2>
          <blockquote className="serif mx-auto mt-8 max-w-[60ch] text-xl leading-relaxed text-ink/90 md:text-2xl">“{synopsis.excerpt.replace(/^In “Avengers: Doomsday,” /, "")}”</blockquote>
          <div className="mt-4 flex justify-center"><SourceLine kind="official" refText={synopsis.source.ref} url={synopsis.source.url} /></div>
          <div className="mt-10 flex justify-center"><Countdown /></div>
          <div className="mx-auto mt-12 max-w-[560px] rounded-3xl border border-alarm/25 bg-alarm/[.06] p-6 text-left">
            <p className="mono text-[11px] tracking-[0.2em] text-alarm">ALREADY SEEN IT?</p>
            <SpoilerText slug="avengers-doomsday" as="p" className="serif mt-3 text-[17px] leading-relaxed text-ink/90">
              Doom wins. He caused the collapse himself, kills Thor, takes Steve prisoner, and when the last two Earths collide he builds a new world and rules it as God Emperor.
            </SpoilerText>
            <Link href="/doomsday" className="mt-4 inline-block text-[14px] text-doom-bright hover:underline">The spoiler file: who dies, the worlds lost, every credits scene →</Link>
          </div>
          <p className="mx-auto mt-12 max-w-[50ch] text-muted">That’s the story so far. Want to see it for yourself?</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/watch?list=official" className="rounded-full bg-doom px-6 py-3 font-medium text-black transition-colors hover:bg-doom-bright">Start the official 15 →</Link>
            <Link href="/multiverse" className="rounded-full border border-line px-6 py-3 transition-colors hover:border-doom">Explore the multiverse</Link>
            <Link href="/characters" className="rounded-full border border-line px-6 py-3 transition-colors hover:border-doom">Meet the characters</Link>
          </div>
        </section>
      </div>
    </>
  );
}
