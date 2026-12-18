"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { theories, theoryCats, type TheoryCat } from "@/data/theories";

type Vote = "buy" | "doubt";
const KEY = "dd:theory-votes:v1";

function persona(buy: number, doubt: number) {
  const n = buy + doubt;
  if (n < 3) return { name: "Fresh recruit", line: "Judge a few more theories to find out what kind of theorist you are." };
  const r = buy / n;
  if (r >= 0.75) return { name: "True believer", line: "Every clue is a clue. Kevin Feige fears you." };
  if (r >= 0.5) return { name: "Optimistic theorist", line: "You want to believe, but you check the evidence first." };
  if (r >= 0.25) return { name: "Hard to convince", line: "Show you the scene, then we’ll talk." };
  return { name: "Doom-level skeptic", line: "Nobody fools you. Not even a Doombot." };
}

/** The theory board: pick a question, weigh each theory, and keep a scorecard (saved on this device). */
export function Theories() {
  const [cat, setCat] = useState<TheoryCat>("stark");
  const [votes, setVotes] = useState<Record<string, Vote>>({});
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      // Saved verdicts can only be read after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVotes(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch {}
    // Links like #theories-antman open that tab.
    const fromHash = () => {
      const m = location.hash.match(/^#theories-(\w+)$/);
      if (m && theoryCats.some((c) => c.key === m[1])) {
        setCat(m[1] as TheoryCat);
        root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const vote = (id: string, v: Vote) => {
    setVotes((old) => {
      const next = { ...old };
      if (next[id] === v) delete next[id];
      else next[id] = v;
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };

  const buy = Object.values(votes).filter((v) => v === "buy").length;
  const doubt = Object.values(votes).filter((v) => v === "doubt").length;
  const p = persona(buy, doubt);
  const list = useMemo(() => theories.filter((t) => t.cat === cat), [cat]);
  const q = theoryCats.find((c) => c.key === cat)!;
  const catDone = (k: TheoryCat) => theories.filter((t) => t.cat === k).every((t) => votes[t.id]);

  return (
    <div ref={root} id="theories" className="scroll-mt-28">
      {/* scorecard */}
      <div className="glass-strong flex flex-wrap items-center gap-6 rounded-3xl p-5 md:p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0">
            <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90" aria-hidden="true">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(255 255 255 / .1)" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e9b44c" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${((buy + doubt) / theories.length) * 97.4} 97.4`} style={{ transition: "stroke-dasharray .6s" }} />
            </svg>
            <span className="display absolute inset-0 flex items-center justify-center text-xl">{buy + doubt}</span>
          </div>
          <div>
            <p className="mono text-[11px] tracking-[0.2em] text-[#e9b44c]">YOUR THEORY SCORECARD</p>
            <p className="display text-3xl leading-tight">{p.name}</p>
            <p className="text-[13px] text-muted">{p.line}</p>
          </div>
        </div>
        <div className="ml-auto flex gap-6 text-center">
          <div><div className="display text-3xl text-doom-bright">{buy}</div><div className="text-[11px] text-muted">bought</div></div>
          <div><div className="display text-3xl text-alarm">{doubt}</div><div className="text-[11px] text-muted">doubted</div></div>
          <div><div className="display text-3xl">{theories.length - buy - doubt}</div><div className="text-[11px] text-muted">to judge</div></div>
        </div>
      </div>

      {/* questions */}
      <div className="-mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-2" role="tablist" aria-label="Theory topics" data-lenis-prevent-vertical>
        {theoryCats.map((c) => (
          <button
            key={c.key}
            role="tab"
            aria-selected={cat === c.key}
            onClick={() => { setCat(c.key); history.replaceState(null, "", `#theories-${c.key}`); }}
            className={`shrink-0 rounded-full border px-4 py-2 text-[14px] transition ${cat === c.key ? "border-[#e9b44c] bg-[#e9b44c]/15 text-[#ffd98a]" : "border-white/10 text-ink/75 hover:border-white/25 hover:text-ink"}`}
          >
            {c.label}
            <span className="mono ml-1.5 text-[11px] opacity-70">{catDone(c.key) ? "✓" : theories.filter((t) => t.cat === c.key).length}</span>
          </button>
        ))}
      </div>

      <h3 className="display mt-6 text-4xl md:text-5xl">{q.q}</h3>
      <ul key={cat} className="mt-6 grid gap-4 md:grid-cols-2">
        {list.map((t, i) => {
          const v = votes[t.id];
          return (
            <li key={t.id} className="theory-card relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0c1511] p-6" style={{ animationDelay: `${i * 70}ms` }}>
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#e9b44c]/10 blur-2xl" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <span className="stamp !px-1.5 !py-0 !text-[10px] text-[#e9b44c]" style={{ transform: "rotate(-2deg)", borderColor: "#e9b44c" }}>THEORY</span>
                {t.by.length > 1 && <span className="mono text-[10px] text-muted">FLOATED BY {t.by.length} OUTLETS</span>}
              </div>
              <h4 className="display mt-3 text-3xl leading-tight">{t.title}</h4>
              <p className="serif mt-2 text-[17px] leading-relaxed text-ink/90">{t.claim}</p>
              <p className="mono mt-4 text-[10px] tracking-[0.2em] text-doom-bright">THE CLUES</p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {t.clues.map((c) => (
                  <li key={c} className="flex gap-2 text-[14px] leading-snug text-ink/80"><span className="text-doom-bright" aria-hidden="true">›</span>{c}</li>
                ))}
              </ul>
              {t.against && (
                <>
                  <p className="mono mt-4 text-[10px] tracking-[0.2em] text-alarm">AGAINST IT</p>
                  <p className="mt-1.5 text-[14px] leading-snug text-ink/80">{t.against}</p>
                </>
              )}
              <p className="mt-4 text-[12px] text-muted">
                Put forward by{" "}
                {t.by.map((b, k) => (
                  <span key={b.url}>
                    <a href={b.url} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">{b.outlet}{b.author ? ` (${b.author})` : ""}</a>
                    {k < t.by.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <div className="mt-auto flex gap-2 pt-5">
                <button onClick={() => vote(t.id, "buy")} aria-pressed={v === "buy"} className={`flex-1 rounded-full border py-2.5 text-[14px] font-medium transition ${v === "buy" ? "border-doom bg-doom text-[#04110a]" : "border-doom/40 text-doom-bright hover:bg-doom/10"}`}>
                  {v === "buy" ? "✓ I buy it" : "I buy it"}
                </button>
                <button onClick={() => vote(t.id, "doubt")} aria-pressed={v === "doubt"} className={`flex-1 rounded-full border py-2.5 text-[14px] font-medium transition ${v === "doubt" ? "border-alarm bg-alarm text-white" : "border-alarm/40 text-[#ff8a8d] hover:bg-alarm/10"}`}>
                  {v === "doubt" ? "✗ Not buying it" : "Not buying it"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 max-w-[80ch] text-[12px] leading-relaxed text-muted">
        These are theories and readings by fans and the entertainment press, not facts. Each one links to who put it forward. Your verdicts stay on this device.
      </p>
    </div>
  );
}
