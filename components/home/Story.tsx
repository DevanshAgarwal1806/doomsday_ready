"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { beats } from "@/data/story";
import { earthBy } from "@/data/earths";
import { bySlug } from "@/data/titles";
import { tmdb, img } from "@/lib/tmdb";
import { SpoilerText } from "@/components/SpoilerText";
import { SourceLine } from "@/components/Stamp";
import type { EarthKey } from "@/data/types";

export function Story() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-beat]").forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) });
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          gsap.from(el.querySelector("[data-card]"), { y: 80, opacity: 0, rotateX: 12, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const b = beats[active];
  const color = earthBy[b.earth as EarthKey]?.color.atmosphere ?? "#7ff0aa";
  const backdrop = img(tmdb(b.slug)?.backdrop, "w1280");

  return (
    <section ref={root} className="relative [overflow:clip]" aria-labelledby="story-h">
      {/* Backdrop that crossfades with the active beat */}
      <div className="sticky top-0 -mb-[100svh] h-svh overflow-hidden" aria-hidden="true">
        {beats.map((x, i) => {
          const src = img(tmdb(x.slug)?.backdrop, "w1280");
          return src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={x.slug + i} src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000" style={{ opacity: i === active ? 0.22 : 0 }} />
          ) : null;
        })}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ground)_20%,transparent_70%),linear-gradient(0deg,var(--ground),transparent_30%,transparent_70%,var(--ground))]" />
        <div className="absolute inset-0 transition-colors duration-1000" style={{ background: `radial-gradient(60% 50% at 80% 50%, ${color}22, transparent 70%)` }} />
      </div>

      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center">
          <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">HOW WE GOT HERE</p>
          <h2 id="story-h" className="display mt-3 text-6xl md:text-8xl">The road to Doomsday</h2>
          <p className="mt-4 max-w-[38ch] text-muted">Only what the films and series show. Beats from titles you haven&apos;t ticked as watched stay blurred.</p>
          <div className="mt-10 hidden md:block">
            <div
              className={`display whitespace-nowrap leading-none tabular-nums transition-colors duration-700 ${b.when.length > 5 ? "text-[5.5rem]" : "text-[9rem]"}`}
              style={{ color }}
              aria-live="polite"
            >
              {b.when}
            </div>
            <div className="mt-6 flex gap-1.5">
              {beats.map((x, i) => (
                <span key={i} className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= active ? color : "rgb(255 255 255 / .12)" }} />
              ))}
            </div>
          </div>
          {backdrop && <span className="sr-only">Background still from {bySlug[b.slug]?.title}</span>}
        </div>

        <ol className="flex flex-col pb-[30svh] md:pt-[30svh]">
          {beats.map((x, i) => {
            const e = earthBy[x.earth as EarthKey];
            return (
              <li key={i} data-beat className="flex min-h-[72svh] items-center py-8 [perspective:1200px]">
                <article data-card className="glass-strong w-full rounded-3xl p-7 md:p-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="mono text-[12px] md:hidden" style={{ color: e?.color.atmosphere }}>{x.when}</span>
                    <span className="rounded-full border px-2.5 py-0.5 mono text-[11px]" style={{ borderColor: e?.color.atmosphere + "88", color: e?.color.atmosphere }}>
                      {e?.code}
                    </span>
                    <Link href={`/library/${x.slug}`} className="text-[14px] text-muted hover:text-ink">{bySlug[x.slug]?.title} →</Link>
                  </div>
                  <h3 className="display mt-4 text-4xl md:text-5xl">{x.title}</h3>
                  <SpoilerText slug={x.slug} as="p" className="serif mt-4 text-lg leading-relaxed text-ink/85">
                    {x.text}
                  </SpoilerText>
                  <div className="mt-5"><SourceLine kind={x.source.kind} refText={x.source.ref} /></div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
