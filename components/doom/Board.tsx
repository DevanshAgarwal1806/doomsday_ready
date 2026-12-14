"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { doomCases } from "@/data/doom";
import { bySlug } from "@/data/titles";
import { tmdb, img } from "@/lib/tmdb";
import { SpoilerText } from "@/components/SpoilerText";
import { SourceLine } from "@/components/Stamp";

export function Board() {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const p = path.current!;
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: reduce ? 0 : len });
      if (!reduce) {
        gsap.to(p, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 80%", scrub: 0.5 } });
        gsap.utils.toArray<HTMLElement>("[data-case]").forEach((el, i) => {
          gsap.from(el, { y: 60, opacity: 0, rotate: i % 2 ? 6 : -6, duration: 0.9, ease: "back.out(1.4)", scrollTrigger: { trigger: el, start: "top 85%" } });
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const n = doomCases.length;
  // zig-zag string through the pins (viewBox 100 x n*100)
  const pts = doomCases.map((_, i) => [i % 2 ? 72 : 28, i * 100 + 18] as const);
  const d = pts.map(([x, y], i) => (i ? `Q ${50} ${y - 50} ${x} ${y}` : `M ${x} ${y}`)).join(" ");

  return (
    <div ref={root} className="relative mx-auto max-w-[1180px] px-4 md:px-6">
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true">
        <path ref={path} d={d} fill="none" stroke="#e0483a" strokeWidth="0.35" vectorEffect="non-scaling-stroke" style={{ filter: "drop-shadow(0 0 4px rgb(240 106 79 / .7))", strokeWidth: 2 }} />
      </svg>
      <ol className="relative flex flex-col">
        {doomCases.map((c, i) => {
          const t = c.titleSlug ? bySlug[c.titleSlug] : undefined;
          const still = img(tmdb(c.titleSlug ?? "")?.backdrops?.[i % 3] ?? tmdb(c.titleSlug ?? "")?.backdrop, "w780");
          return (
            <li key={c.no} className={`flex min-h-[420px] items-start md:w-1/2 ${i % 2 ? "md:self-end md:pl-10" : "md:pr-10"}`}>
              <article data-case className="relative w-full" style={{ transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)` }}>
                <span className="absolute left-1/2 top-[-10px] z-10 h-5 w-5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff8f7a,#b3261e_60%,#5a0f0a)] shadow-[0_4px_8px_rgba(0,0,0,.6)]" aria-hidden="true" />
                <div className="overflow-hidden rounded-2xl bg-paper text-paper-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,.9)]">
                  {still && (
                    <div className="relative h-44 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={still} alt="" loading="lazy" className="h-full w-full object-cover grayscale-[.35] contrast-110" />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(232_226_211/.9))]" />
                      <span className="mono absolute left-4 top-4 rounded bg-black/75 px-2 py-0.5 text-[11px] text-[#ff8f7a]">CASE {c.no}</span>
                    </div>
                  )}
                  <div className="p-6 pt-3">
                    <div className="mono text-[11px] uppercase tracking-wider text-[#6b6455]">{formatDate(c.date)} · {c.where}</div>
                    <h3 className="display mt-2 text-4xl">{c.title}</h3>
                    <SpoilerText slug={c.titleSlug} as="p" className="serif mt-3 text-[16px] leading-relaxed">{c.shown}</SpoilerText>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 [&_*]:!text-[#5b5547]">
                      <SourceLine kind={c.source.kind} refText={c.source.ref} />
                      {t && <Link href={`/library/${t.slug}`} className="text-[13px] underline underline-offset-2">Open {t.title} →</Link>}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function formatDate(s: string) {
  const [y, m, d] = s.split("-");
  const month = new Date(+y, +m - 1, 1).toLocaleString("en-US", { month: "short" });
  return d ? `${month} ${+d}, ${y}` : `${month} ${y}`;
}
