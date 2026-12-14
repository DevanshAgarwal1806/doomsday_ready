"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { postCredits } from "@/data/postCredits";
import { bySlug } from "@/data/titles";
import { tmdb, img } from "@/lib/tmdb";
import { SpoilerText } from "@/components/SpoilerText";

export function PostCreditsList() {
  const [onlyPayoffs, setOnlyPayoffs] = useState(false);
  const [order, setOrder] = useState<"release" | "story">("release");

  const groups = useMemo(() => {
    const m = new Map<string, typeof postCredits>();
    for (const p of postCredits) {
      if (onlyPayoffs && !p.paidOff) continue;
      m.set(p.title, [...(m.get(p.title) ?? []), p]);
    }
    return [...m.entries()].sort(([a], [b]) =>
      order === "story" ? bySlug[a].story - bySlug[b].story : (bySlug[a].released ?? "").localeCompare(bySlug[b].released ?? ""),
    );
  }, [onlyPayoffs, order]);

  return (
    <div className="mx-auto max-w-[1100px] px-4 md:px-6">
      <div className="glass-strong sticky top-24 z-20 flex flex-wrap items-center gap-3 rounded-2xl p-3">
        <div className="glass flex rounded-full p-1 text-[13px]">
          {(["release", "story"] as const).map((o) => (
            <button key={o} onClick={() => setOrder(o)} aria-pressed={order === o} className={`rounded-full px-4 py-1.5 ${order === o ? "bg-doom font-semibold text-[#04110a]" : "text-ink/75"}`}>
              {o === "release" ? "Release order" : "Story order"}
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-2 px-2 text-[14px]">
          <input type="checkbox" checked={onlyPayoffs} onChange={(e) => setOnlyPayoffs(e.target.checked)} className="accent-[var(--doom)]" />
          Only scenes paid off on screen
        </label>
        <span className="mono ml-auto px-2 text-[12px] text-muted">{postCredits.length} scenes</span>
      </div>

      <ol className="relative mt-10 flex flex-col gap-8 border-l border-line pl-6 md:pl-10">
        {groups.map(([slug, scenes]) => {
          const t = bySlug[slug];
          const d = tmdb(slug);
          return (
            <li key={slug} className="relative">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-doom shadow-[0_0_12px_#4fbf7e] md:-left-[47px]" aria-hidden="true" />
              <div className="glass overflow-hidden rounded-3xl md:grid md:grid-cols-[150px_1fr]">
                <Link href={`/library/${slug}`} className="hidden md:block">
                  {d?.poster && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img(d.poster, "w342")!} alt="" loading="lazy" className="h-full w-full object-cover" />
                  )}
                </Link>
                <div className="p-6">
                  <Link href={`/library/${slug}`} className="display text-3xl hover:text-doom-bright">{t.title}</Link>
                  <span className="ml-3 text-[13px] text-muted">{t.year}</span>
                  <ul className="mt-4 flex flex-col gap-4">
                    {scenes.map((s, i) => (
                      <li key={i} className="border-t border-line pt-4 first:border-0 first:pt-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className={`mono rounded px-2 py-0.5 text-[11px] uppercase ${s.type === "mid" ? "bg-quoted/15 text-quoted" : "bg-onscreen/15 text-onscreen"}`}>{s.type}-credits</span>
                          {s.paidOff && <Link href={`/library/${s.paidOff}`} className="text-[13px] text-doom-bright hover:underline">Paid off in {bySlug[s.paidOff]?.title} →</Link>}
                        </div>
                        <SpoilerText slug={slug} as="p" className="serif mt-2 text-[16px] leading-relaxed text-ink/85">{s.shown}</SpoilerText>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
