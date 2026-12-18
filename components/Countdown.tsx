"use client";

import { useEffect, useState } from "react";

/** Counts down to local midnight, Dec 18 2026 (in theaters). */
const TARGET = () => new Date(2026, 11, 18, 0, 0, 0).getTime();

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Countdown({ size = "lg" }: { size?: "lg" | "sm" }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(TARGET() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left !== null && left <= 0) {
    const day = Math.floor(-left / 86400000) + 1;
    return (
      <div className="flex flex-col items-start gap-1 md:items-center" role="status">
        <span className={`display leading-none text-doom-bright ${size === "lg" ? "text-5xl md:text-6xl" : "text-3xl"}`}>Now in theaters</span>
        <span className="mono text-[11px] tracking-[0.2em] text-muted">DAY {day} OF RELEASE</span>
      </div>
    );
  }
  const t = left === null ? null : split(left);
  const cells: [string, number | undefined][] = [["days", t?.d], ["hrs", t?.h], ["min", t?.m], ["sec", t?.s]];
  const num = size === "lg" ? "text-5xl md:text-6xl" : "text-3xl";
  return (
    <div className="flex items-end gap-3 md:gap-5" role="timer" aria-label={t ? `${t.d} days, ${t.h} hours, ${t.m} minutes until release` : "Countdown"}>
      {cells.map(([label, v], i) => (
        <div key={label} className="flex flex-col items-center">
          <span className={`display tabular-nums ${num} ${i === 3 ? "text-alarm" : ""}`}>
            {v === undefined ? "--" : String(v).padStart(2, "0")}
          </span>
          <span className="mono text-[11px] text-muted mt-1">{label}</span>
        </div>
      ))}
    </div>
  );
}
