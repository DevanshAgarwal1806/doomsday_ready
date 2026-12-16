"use client";

import { useEffect, useRef, useState } from "react";

/**
 * First-visit loading screen for the home page. It covers the hero while Doom and the Earth textures
 * download, shows real progress, then lifts away. `target` is 0–1 real progress; `ready` means done.
 */
export function Loader({ target, ready, onLeave, onGone }: { target: number; ready: boolean; onLeave: () => void; onGone: () => void }) {
  const [shown, setShown] = useState(0); // displayed %, eased toward the target
  const [leaving, setLeaving] = useState(false);
  const shownRef = useRef(0);
  const goal = useRef(0);
  useEffect(() => {
    goal.current = ready ? 100 : Math.min(96, target * 100);
  }, [ready, target]);

  // Ease the number toward the goal every frame, so it never jumps or stalls visibly.
  useEffect(() => {
    let id = 0;
    const tick = () => {
      const g = goal.current;
      const next = shownRef.current + (g - shownRef.current) * (g === 100 ? 0.25 : 0.06) + (g > shownRef.current ? 0.15 : 0);
      shownRef.current = Math.min(next, g);
      setShown(shownRef.current);
      if (shownRef.current >= 99 && g === 100) {
        setLeaving(true);
        return;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    onLeave();
    const t = setTimeout(onGone, 950);
    return () => clearTimeout(t);
  }, [leaving, onLeave, onGone]);

  const pct = Math.round(shown);
  const rows: [string, string, number][] = [
    ["EARTH-616", "LOCKED", 30],
    ["EARTH-828", "LOCKED", 55],
    ["EARTH-10005", "LOCKED", 78],
    ["VICTOR VON DOOM", "SIGHTED", 99],
  ];

  return (
    <div
      className={`site-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#050b08] ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={leaving ? "Loaded" : `Loading, ${pct}%`}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_191_126/.16),transparent)]" aria-hidden="true" />

      <div className="loader-inner relative flex w-[min(340px,82vw)] flex-col">
        <div className="flex items-center gap-3">
          <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true" className="loader-mark">
            <path d="M16 3 L28 10 V22 L16 29 L4 22 V10 Z" fill="none" stroke="#7ff0aa" strokeWidth="1.6" />
            <path d="M10 13.5 H22 M10 18 H22 M16 13.5 V25" stroke="#eef1ec" strokeWidth="2" />
          </svg>
          <span className="display text-3xl leading-none">Doomsday Dossier</span>
        </div>

        <div className="mt-8 flex items-baseline justify-between">
          <span className="mono text-[11px] tracking-[0.25em] text-muted">{leaving ? "FILE OPEN" : "OPENING THE FILE"}</span>
          <span className="display text-4xl tabular-nums text-doom-bright">{String(pct).padStart(3, "0")}</span>
        </div>
        <div className="mt-2 h-px w-full bg-white/10">
          <div className="h-px bg-doom-bright shadow-[0_0_12px_#7ff0aa]" style={{ width: `${shown}%` }} />
        </div>

        <ul className="mono mt-5 flex flex-col gap-1.5 text-[11px] tracking-[0.15em]">
          {rows.map(([k, v, at]) => {
            const done = shown >= at;
            return (
              <li key={k} className={`flex items-center gap-2 transition-colors duration-300 ${done ? "text-ink/85" : "text-white/20"}`}>
                <span>{k}</span>
                <span className="flex-1 border-b border-dotted border-current opacity-40" />
                <span className={done ? "text-doom-bright" : ""}>{done ? v : "···"}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
