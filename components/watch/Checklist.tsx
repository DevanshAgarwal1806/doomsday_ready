"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { lists, whyFor, type ListKey } from "@/data/watchlists";
import { bySlug, franchiseLabel, kindLabel } from "@/data/titles";
import { earthBy } from "@/data/earths";
import { useWatch } from "@/components/providers/Providers";
import { tmdb, img, minutesFor, runtimeLabel, hours } from "@/lib/tmdb";

/** Story-order blocks. Each universe has its own clock, so story order is told one universe at a time. */
const storyGroups = [
  { code: "Earth-616", name: "The MCU, with its trips to the TVA and Earth-828" },
  { code: "Earth-10005", name: "The X-Men films' universe" },
  { code: "Raimi films", name: "Tobey Maguire's Spider-Man" },
  { code: "Webb films", name: "Andrew Garfield's Spider-Man" },
];
const groupOf = (story: number) => Math.min(Math.floor(story / 1000), storyGroups.length - 1);
import { Stamp } from "@/components/Stamp";

type Order = "release" | "story";

function Ring({ pct, size = 132 }: { pct: number; size?: number }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(255 255 255 / .1)" strokeWidth="8" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#ringg)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)", filter: "drop-shadow(0 0 6px #4fbf7e)" }}
      />
      <defs>
        <linearGradient id="ringg" x1="0" x2="1">
          <stop offset="0" stopColor="#4fbf7e" />
          <stop offset="1" stopColor="#b8ffd4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** The film itself, after every list but "Everything" (which already includes it). */
function FinishLine() {
  const { watched, toggle } = useWatch();
  const on = watched.has("avengers-doomsday");
  const p = img(tmdb("avengers-doomsday")?.poster, "w154");
  return (
    <div className="mt-6 flex items-center gap-4 rounded-2xl border border-doom/30 bg-doom/[.07] p-4 sm:p-5">
      <button
        onClick={() => toggle("avengers-doomsday")}
        aria-pressed={on}
        aria-label={on ? "Unmark Avengers: Doomsday" : "Mark Avengers: Doomsday as watched"}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 transition ${on ? "border-doom bg-doom" : "border-doom/60 hover:border-doom-bright"}`}
      >
        {on && <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="#04110a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </button>
      {p && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p} alt="" loading="lazy" className="h-[84px] w-[56px] shrink-0 rounded-md object-cover" />
      )}
      <div className="min-w-0 flex-1">
        <p className="mono text-[11px] tracking-[0.2em] text-doom-bright">THE FINISH LINE · IN THEATERS NOW</p>
        <p className="display mt-1 text-2xl leading-tight md:text-3xl">Avengers: Doomsday</p>
        <p className="mt-1 text-[13px] text-muted">{on ? "Seen it. Doomsday spoilers are open across the site." : "Tick it once you've seen it to open up Doomsday spoilers across the site."}</p>
      </div>
      <Link href="/doomsday" className="glass hidden h-10 shrink-0 items-center rounded-full px-4 text-[13px] hover:text-doom-bright sm:inline-flex">Spoiler file →</Link>
    </div>
  );
}

export function Checklist() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = (params.get("list") as ListKey) || "official";
  const [key, setKey] = useState<ListKey>(lists.some((l) => l.key === initial) ? initial : "official");
  const [order, setOrder] = useState<Order>("release");
  const [hideDone, setHideDone] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const { watched, toggle, reset, ready } = useWatch();

  const list = lists.find((l) => l.key === key)!;
  const items = useMemo(() => {
    const arr = list.slugs.map((s) => bySlug[s]).filter(Boolean);
    return arr.sort((a, b) =>
      order === "story" ? a.story - b.story : (a.released ?? "").localeCompare(b.released ?? "") || a.year - b.year,
    );
  }, [list, order]);

  const done = items.filter((t) => watched.has(t.slug));
  const left = items.filter((t) => !watched.has(t.slug));
  const minsLeft = left.reduce((n, t) => n + minutesFor(t.slug), 0);
  const pct = items.length ? done.length / items.length : 0;
  const upNext = left[0]?.slug;

  useEffect(() => {
    if (ready && items.length && done.length === items.length) {
      // Celebration is a one-shot reaction to the list becoming complete.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCelebrate(true);
      const id = setTimeout(() => setCelebrate(false), 3800);
      return () => clearTimeout(id);
    }
  }, [done.length, items.length, ready]);

  const pick = (k: ListKey) => {
    setKey(k);
    router.replace(`/watch?list=${k}`, { scroll: false });
  };

  const share = async () => {
    const url = `${location.origin}/watch?list=${key}&w=${[...watched].join(",")}`;
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  const shown = hideDone ? left : items;

  return (
    <div className="mx-auto max-w-[1320px] px-6">
      {/* List picker */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Watch lists">
        {lists.map((l, i) => {
          const d = l.slugs.filter((s) => watched.has(s)).length;
          const on = l.key === key;
          return (
            <button
              key={l.key}
              role="tab"
              aria-selected={on}
              onClick={() => pick(l.key)}
              className={`relative overflow-hidden rounded-2xl p-5 text-left transition ${on ? "glass-strong ring-1 ring-doom/60" : "glass opacity-75 hover:opacity-100"}`}
            >
              <div className="flex items-center justify-between">
                <span className="mono text-[11px] text-muted">LIST {String(i + 1).padStart(2, "0")}</span>
                {l.key === "official" && <Stamp kind="official" tilt={0} className="!text-[10px]" />}
              </div>
              <div className="display mt-2 text-3xl">{l.name}</div>
              <div className="mt-1 text-[13px] text-muted">{l.tagline}</div>
              <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full bg-doom transition-[width] duration-700" style={{ width: `${(d / l.slugs.length) * 100}%` }} />
              </div>
              <div className="mono mt-2 text-[11px] text-muted">{d} / {l.slugs.length} watched</div>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Progress panel */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass-strong rounded-3xl p-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <Ring pct={pct} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="display text-4xl">{Math.round(pct * 100)}%</span>
                  <span className="mono text-[10px] text-muted">READY</span>
                </div>
              </div>
              <div>
                <div className="display text-3xl">{done.length}<span className="text-muted">/{items.length}</span></div>
                <div className="text-[13px] text-muted">watched</div>
                <div className="mt-3 display text-2xl">{hours(minsLeft)}</div>
                <div className="text-[13px] text-muted">left to watch (approx.)</div>
              </div>
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-muted">{list.blurb}</p>
            {list.source && <p className="mt-2 text-[12px] text-official">Source: {list.source.ref}</p>}

            <div className="mt-6 flex flex-col gap-2">
              <div className="glass flex rounded-full p-1 text-[13px]" role="group" aria-label="Order">
                {(["release", "story"] as Order[]).map((o) => (
                  <button key={o} onClick={() => setOrder(o)} aria-pressed={order === o} className={`flex-1 rounded-full py-2 transition ${order === o ? "bg-doom text-[#04110a] font-semibold" : "text-ink/75"}`}>
                    {o === "release" ? "Release order" : "Story order"}
                  </button>
                ))}
              </div>
              <label className="flex cursor-pointer items-center gap-2 px-2 py-1 text-[14px] text-ink/80">
                <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} className="accent-[var(--doom)]" />
                Hide watched
              </label>
              <div className="flex gap-2">
                <button onClick={share} className="glass flex-1 rounded-full py-2.5 text-[14px] hover:text-doom-bright">{copied ? "Link copied ✓" : "Share progress"}</button>
                <button onClick={() => confirm("Clear all watched titles on this device?") && reset()} className="glass rounded-full px-4 py-2.5 text-[14px] text-muted hover:text-alarm">Reset</button>
              </div>
            </div>
            {order === "story" && <p className="mt-4 text-[12px] leading-relaxed text-muted">Story order follows when events happen on screen. Each universe runs on its own clock, so the list goes one universe at a time.</p>}
          </div>
        </aside>

        {/* Rows */}
        <div className="min-w-0">
        <ol className="flex flex-col gap-3">
          {shown.map((t, i) => {
            const on = watched.has(t.slug);
            const g = groupOf(t.story);
            const newGroup = order === "story" && (i === 0 || groupOf(shown[i - 1].story) !== g);
            const d = tmdb(t.slug);
            const e = earthBy[t.earth];
            const why = whyFor[t.slug];
            const isNext = t.slug === upNext;
            return (
              <Fragment key={t.slug}>
              {newGroup && (
                <li className={`flex items-baseline gap-3 px-1 ${i === 0 ? "" : "mt-6"}`} aria-hidden="true">
                  <span className="mono text-[12px] tracking-[0.2em] text-doom-bright">{storyGroups[g].code.toUpperCase()}</span>
                  <span className="text-[13px] text-muted">{storyGroups[g].name}</span>
                  <span className="h-px flex-1 self-center bg-white/10" />
                </li>
              )}
              <li className={`group relative overflow-hidden rounded-2xl transition ${on ? "bg-white/[.02]" : "glass"} ${isNext ? "ring-1 ring-doom/70" : ""}`}>
                <div className="flex items-center gap-4 p-3 pr-4 md:gap-5">
                  <button
                    onClick={() => toggle(t.slug)}
                    className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition ${on ? "border-doom bg-doom" : "border-white/30 hover:border-doom-bright"}`}
                    aria-pressed={on}
                    aria-label={`${on ? "Unmark" : "Mark"} ${t.title} as watched`}
                  >
                    {on && (
                      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="#04110a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                  </button>
                  <span className="mono hidden w-6 text-[12px] text-muted sm:block">{String(items.indexOf(t) + 1).padStart(2, "0")}</span>
                  <Link href={`/library/${t.slug}`} className="relative shrink-0">
                    {d?.poster && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img(d.poster, "w154")!} alt="" loading="lazy" className={`h-[84px] w-[56px] rounded-md object-cover transition ${on ? "grayscale opacity-40" : ""}`} />
                    )}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="relative inline-block max-w-full">
                      <Link href={`/library/${t.slug}`} className={`display block line-clamp-2 text-2xl leading-[0.95] md:truncate md:text-3xl transition-colors ${on ? "text-muted" : "hover:text-doom-bright"}`}>
                        {t.title}
                      </Link>
                      <span className="strike pointer-events-none absolute left-0 top-1/2 h-[3px] rounded-full bg-alarm" style={{ width: on ? "100%" : "0%" }} aria-hidden="true" />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
                      <span>{t.year}</span>
                      <span>{kindLabel[t.kind]}{t.note ? ` · ${t.note}` : ""}</span>
                      <span>{runtimeLabel(t.slug)}</span>
                      <span className="mono text-[11px]" style={{ color: e?.color.atmosphere }}>{e?.code}</span>
                      <span className="hidden md:inline">{franchiseLabel[t.franchise]}</span>
                    </div>
                  </div>
                  {isNext && !on && <span className="mono hidden rounded-full bg-doom/15 px-3 py-1 text-[11px] text-doom-bright md:inline">UP NEXT</span>}
                  {on && <Stamp kind="watched" tilt={-8} className="stamp-in hidden md:inline-flex" />}
                  {why && (
                    <button onClick={() => setOpen(open === t.slug ? null : t.slug)} className="glass hidden h-9 rounded-full px-3 text-[13px] text-ink/80 hover:text-ink sm:block" aria-expanded={open === t.slug}>
                      Why?
                    </button>
                  )}
                </div>
                {why && open === t.slug && <p className="border-t border-line px-5 py-4 text-[14px] leading-relaxed text-ink/85 sm:pl-[136px]">{why}</p>}
              </li>
              </Fragment>
            );
          })}
          {shown.length === 0 && <li className="glass rounded-2xl p-10 text-center text-muted">All done. You&apos;re Doomsday-ready.</li>}
        </ol>
        {key !== "all" && <FinishLine />}
        </div>
      </div>

      {celebrate && (
        <div className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center" aria-live="polite">
          <div className="celebrate glass-strong rounded-3xl px-10 py-8 text-center">
            <div className="display text-6xl text-doom-bright">List complete</div>
            <div className="mt-2 text-muted">{list.name}: every title watched. Doom awaits.</div>
          </div>
        </div>
      )}
    </div>
  );
}
