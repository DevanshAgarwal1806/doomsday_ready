"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Countdown } from "@/components/Countdown";
import { Stamp } from "@/components/Stamp";
import { img } from "@/lib/tmdb";
import { synopsis } from "@/data/facts";
import { titles } from "@/data/titles";
import { Loader } from "@/components/home/Loader";
import { useScrollLock } from "@/lib/scrollLock";
import { boot } from "@/lib/boot";

const EarthsScene = dynamic(() => import("@/components/three/EarthsScene"), { ssr: false });

/** Fan poster of Doom from TMDB (images may be fan art; facts may not). */
const DOOM_ART = "/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg";


export function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const doom = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const doomImg = useRef<HTMLImageElement>(null);

  // ---- Loading: the hero waits for Doom, the Earth textures and the fonts, then reveals itself.
  // The loading screen only shows when the site is opened fresh on this page, not when arriving from another page.
  const [loading, setLoading] = useState(() => !boot.done);
  const [revealed, setRevealed] = useState(() => boot.done);
  const [doomReady, setDoomReady] = useState(false);
  const [earthsReady, setEarthsReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [sceneP, setSceneP] = useState(0);
  const [minWait, setMinWait] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  useScrollLock(loading);

  useEffect(() => {
    let first = true;
    try { first = !sessionStorage.getItem("dd:seen"); sessionStorage.setItem("dd:seen", "1"); } catch {}
    const a = setTimeout(() => setMinWait(true), first ? 900 : 250);
    const b = setTimeout(() => setTimedOut(true), 7000); // never hold anyone longer than this
    document.fonts?.ready.then(() => setFontsReady(true)).catch(() => setFontsReady(true));
    // The Doom image may have finished before React attached onLoad.
    if (doomImg.current?.complete && doomImg.current.naturalWidth) setDoomReady(true);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  const onSceneProgress = useCallback((p: number) => setSceneP(p), []);
  const onSceneReady = useCallback(() => setEarthsReady(true), []);
  const onLoaderLeave = useCallback(() => setRevealed(true), []);
  const onLoaderGone = useCallback(() => setLoading(false), []);
  const loadTarget = (fontsReady ? 0.1 : 0) + (doomReady ? 0.25 : 0) + (earthsReady ? 0.65 : sceneP * 0.6);
  const allReady = timedOut || (minWait && doomReady && earthsReady && fontsReady);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (s) => (progress.current = s.progress),
      });
      if (reduce) return;
      // Scroll choreography
      const tl = gsap.timeline({ scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.to(ring.current, { scale: 1.6, opacity: 0, ease: "none" }, 0)
        .to("[data-float]", { opacity: 0, ease: "none", duration: 0.3 }, 0)
        .to(doom.current, { scale: 1.14, yPercent: -6, ease: "none" }, 0)
        .to(title.current, { letterSpacing: "0.06em", opacity: 0.25, ease: "none" }, 0)
        .to(bar.current, { opacity: 0, y: 30, ease: "none", duration: 0.25 }, 0)
        .fromTo(line.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.3 }, 0.35)
        .to(line.current, { opacity: 0, y: -30, duration: 0.2 }, 0.85);
    }, wrap);
    return () => ctx.revert();
  }, []);

  // Intro: plays as the loading screen lifts (or straight away when arriving from another page).
  useEffect(() => {
    if (!revealed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(title.current, { yPercent: 18, opacity: 0, duration: 1.6, ease: "expo.out", delay: 0.2 });
      gsap.from(doom.current, { scale: 1.12, opacity: 0, duration: 2.2, ease: "expo.out" });
      gsap.from(bar.current, { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.7 });
      gsap.from(ring.current, { scale: 0.2, opacity: 0, duration: 2.4, ease: "expo.out", delay: 0.3 });
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
        gsap.from(el, { y: 30, opacity: 0, duration: 1.2, delay: 1 + i * 0.15, ease: "expo.out" });
        gsap.to(el, { y: "+=10", duration: 3 + i, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 2 });
      });
    }, wrap);
    return () => ctx.revert();
  }, [revealed]);

  // Pointer parallax on Doom
  useEffect(() => {
    const el = doom.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      gsap.to(el.firstElementChild, { x: x * -22, y: y * -14, duration: 1.2, ease: "power3.out" });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section ref={wrap} className="relative h-[240vh]" aria-label="Avengers: Doomsday">
      {/* Outside the pinned panel (which forms its own layer), so it can cover the nav too. */}
      {loading && <Loader target={loadTarget} ready={allReady} onLeave={onLoaderLeave} onGone={onLoaderGone} />}
      <noscript><style>{".site-loader{display:none}"}</style></noscript>
      <div className="sticky top-0 h-svh overflow-hidden bg-[radial-gradient(120%_80%_at_50%_30%,#0d2418_0%,#050b08_60%)]">
        <div className="absolute inset-0 transition-opacity duration-[1400ms] ease-out" style={{ opacity: earthsReady ? 1 : 0 }}>
          <EarthsScene progress={progress} onLoadProgress={onSceneProgress} onReady={onSceneReady} />
        </div>

        {/* Giant wordmark, behind Doom */}
        <div className="pointer-events-none absolute inset-x-0 top-[14svh] z-[1] flex flex-col items-center">
          <p className="mono text-[12px] md:text-sm text-doom-bright/90 mb-2 tracking-[0.25em]">AN UNOFFICIAL FIELD GUIDE TO</p>
          <h1 ref={title} className="display shimmer select-none text-center text-[22vw] md:text-[17vw] leading-[0.8]">
            DOOMSDAY
          </h1>
          <p className="display text-xl md:text-3xl text-ink/80 tracking-[0.3em] -mt-1 md:-mt-3">AVENGERS</p>
        </div>

        {/* Portal ring behind Doom */}
        <div ref={ring} className="pointer-events-none absolute left-1/2 top-[52%] z-[2] aspect-square w-[min(74vh,86vw)] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <div className="portal absolute inset-0 rounded-full" />
          <div className="portal-sparks absolute inset-[-3%] rounded-full" />
        </div>

        {/* Floating stats (inspiration: callouts around the hero object) */}
        <div className="pointer-events-none absolute inset-0 z-[3] hidden lg:block" aria-hidden="true">
          <div data-float className="glass absolute left-[7%] top-[56%] rounded-2xl px-4 py-3">
            <div className="display text-4xl text-doom-bright">3</div>
            <div className="text-[12px] text-muted">universes on a collision course</div>
          </div>
          <div data-float className="glass absolute right-[8%] top-[50%] rounded-2xl px-4 py-3">
            <div className="display text-4xl">15</div>
            <div className="text-[12px] text-muted">titles on Disney+&apos;s official list</div>
          </div>
          <div data-float className="glass absolute right-[21%] top-[49%] rounded-2xl px-4 py-3 max-xl:hidden [@media(max-height:760px)]:hidden">
            <div className="display text-4xl">{titles.length}</div>
            <div className="text-[12px] text-muted">films &amp; series in this guide</div>
          </div>
        </div>

        {/* Vertical side text: official poster line */}
        <div className="pointer-events-none absolute right-5 top-1/2 z-[3] hidden -translate-y-1/2 md:block" aria-hidden="true">
          <span className="mono block text-[11px] tracking-[0.4em] text-ink/50 [writing-mode:vertical-rl]">12.18.26 IS DOOMSDAY</span>
        </div>
        <div className="pointer-events-none absolute left-6 top-1/2 z-[3] hidden -translate-y-1/2 flex-col items-center gap-3 md:flex" aria-hidden="true">
          <span className="mono text-[11px] tracking-[0.3em] text-ink/50 [writing-mode:vertical-rl] rotate-180">SCROLL</span>
          <span className="relative h-10 w-6 rounded-full border border-ink/40">
            <span className="scroll-dot absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-doom-bright" />
          </span>
        </div>

        {/* Doom */}
        <div ref={doom} className="pointer-events-none absolute inset-x-0 bottom-0 top-[8svh] z-[2] flex justify-center">
          <div className="relative h-full aspect-[2/3] max-w-[110vw]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={doomImg}
              onLoad={() => setDoomReady(true)}
              onError={() => setDoomReady(true)}
              src={img(DOOM_ART, "w1280") ?? ""}
              alt="Doctor Doom in his green hood and cloak, rising out of green smoke (fan poster)"
              className="h-full w-full object-cover transition-opacity duration-700"
              style={{
                opacity: doomReady ? 1 : 0,
                maskImage: "radial-gradient(ellipse 46% 58% at 50% 42%, #000 52%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 46% 58% at 50% 42%, #000 52%, transparent 100%)",
              }}
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Mid-scroll line from the official synopsis */}
        <p ref={line} className="absolute inset-x-0 top-[46svh] z-[3] text-center display text-4xl md:text-7xl px-6 opacity-0 text-balance [text-shadow:0_4px_40px_rgba(0,0,0,.9)]">
          Three universes.<br />One deadly collision course.
        </p>

        {/* Bottom glass bar */}
        <div ref={bar} className="absolute inset-x-0 bottom-0 z-[4] px-6 pb-5 md:pb-8">
          <div className="glass mx-auto flex max-w-[1272px] flex-col gap-5 rounded-2xl p-5 md:flex-row md:items-center md:justify-between md:gap-8 md:p-6">
            <div className="hidden max-w-[520px] flex-col gap-2 md:flex">
              <div className="flex items-center gap-3">
                <Stamp kind="official" />
                <span className="text-[13px] text-muted">Official synopsis &middot; Disney</span>
              </div>
              <p className="serif text-[15px] md:text-base leading-snug text-ink/90">&ldquo;{synopsis.excerpt}&rdquo;</p>
            </div>
            <div className="flex flex-col items-start gap-1 md:items-center">
              <span className="text-[13px] text-muted">Released December 18, 2026</span>
              <Countdown />
            </div>
            <div className="flex w-full flex-col gap-3 md:w-[360px] md:shrink-0">
              <div className="flex gap-3">
                <Link href="/watch" className="inline-flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-doom px-5 font-semibold text-[#04110a] shadow-[0_0_30px_-6px_rgb(79_191_126/.7)] transition hover:bg-doom-bright">
                  Get Doomsday-ready
                </Link>
                <Link href="/doomsday" className="glass inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-5 font-medium transition hover:text-doom-bright">
                  Seen it? Spoilers
                </Link>
              </div>
              <Link href="/new-here" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 transition hover:border-doom/50 hover:bg-black/40">
                <span className="mono flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-doom/35 leading-none text-doom-bright" aria-hidden="true">
                  <span className="text-[16px]">12</span>
                  <span className="mt-0.5 text-[8px] tracking-[0.2em]">CH</span>
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="mono text-[10.5px] tracking-[0.2em] text-doom-bright">NEW TO MARVEL?</span>
                  <span className="text-[15px] font-medium text-ink">Read the story so far <span className="font-normal text-muted">· 10 min</span></span>
                </span>
                <span className="ml-auto text-lg text-muted transition group-hover:translate-x-1 group-hover:text-doom-bright" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-40 bg-gradient-to-t from-ground to-transparent" />
      </div>
    </section>
  );
}
