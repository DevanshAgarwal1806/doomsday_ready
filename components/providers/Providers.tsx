"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { registerLenis } from "@/lib/scrollLock";
import { boot } from "@/lib/boot";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Watch progress (saved on this device) ── */
type WatchCtx = {
  watched: Set<string>;
  toggle: (slug: string) => void;
  setMany: (slugs: string[], on: boolean) => void;
  reset: () => void;
  ready: boolean;
};
const Watch = createContext<WatchCtx | null>(null);
const KEY = "dd:watched:v1";

/* ── Spoiler shield ── */
type SpoilerCtx = {
  /** "smart": hide plots & post-credits for titles you haven't ticked. "off": show everything. */
  mode: "smart" | "off";
  setMode: (m: "smart" | "off") => void;
  isHidden: (slug?: string) => boolean;
};
const Spoiler = createContext<SpoilerCtx | null>(null);
const SKEY = "dd:spoiler:v1";

export function Providers({ children }: { children: React.ReactNode }) {
  const [watched, setWatched] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  const [mode, setModeState] = useState<"smart" | "off">("smart");

  // After the first render, the app counts as booted (see lib/boot.ts).
  useEffect(() => {
    boot.done = true;
  }, []);

  // Load saved state (+ accept a shared progress link: ?w=slug,slug)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]") as string[];
      const shared = new URLSearchParams(location.search).get("w");
      const merged = new Set([...saved, ...(shared ? shared.split(",").filter(Boolean) : [])]);
      // Reading saved progress from localStorage has to happen after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWatched(merged);
      const m = localStorage.getItem(SKEY);
      if (m === "off" || m === "smart") setModeState(m);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify([...watched]));
  }, [watched, ready]);

  const toggle = useCallback((slug: string) => {
    setWatched((w) => {
      const n = new Set(w);
      if (n.has(slug)) n.delete(slug); else n.add(slug);
      return n;
    });
  }, []);
  const setMany = useCallback((slugs: string[], on: boolean) => {
    setWatched((w) => {
      const n = new Set(w);
      for (const s of slugs) {
        if (on) n.add(s);
        else n.delete(s);
      }
      return n;
    });
  }, []);
  const reset = useCallback(() => setWatched(new Set()), []);

  const setMode = useCallback((m: "smart" | "off") => {
    setModeState(m);
    localStorage.setItem(SKEY, m);
  }, []);
  const isHidden = useCallback((slug?: string) => mode === "smart" && !!slug && !watched.has(slug), [mode, watched]);

  // Smooth scroll, kept in sync with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    registerLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  const watchValue = useMemo(() => ({ watched, toggle, setMany, reset, ready }), [watched, toggle, setMany, reset, ready]);
  const spoilerValue = useMemo(() => ({ mode, setMode, isHidden }), [mode, setMode, isHidden]);

  return (
    <Watch.Provider value={watchValue}>
      <Spoiler.Provider value={spoilerValue}>{children}</Spoiler.Provider>
    </Watch.Provider>
  );
}

export function useWatch() {
  const c = useContext(Watch);
  if (!c) throw new Error("useWatch outside Providers");
  return c;
}
export function useSpoiler() {
  const c = useContext(Spoiler);
  if (!c) throw new Error("useSpoiler outside Providers");
  return c;
}
