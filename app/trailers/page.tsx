import type { Metadata } from "next";
import videos from "@/data/videos.json";
import { PageHead } from "@/components/PageHead";
import { Video } from "@/components/trailers/Video";
import { SourceLine } from "@/components/Stamp";

export const metadata: Metadata = {
  alternates: { canonical: "/trailers" },
  title: "Trailers",
  description: "Every official Avengers: Doomsday trailer, teaser and clip from Marvel Studios.",
};

type V = { key: string; name: string; type: string; published: string };
const all = videos as V[];
const pick = (name: string) => all.find((v) => v.name === name);

const featured = pick("Final Trailer");
const main = ["Official Trailer", "Special Look", "The Return", "Official Clip: “Thor & Steve”", "Official Clip \"We've Got Trust Issues\""].map(pick).filter(Boolean) as V[];
const returns = ["Steve Rogers Will Return", "Thor Will Return", "The X-Men Will Return", "The Wakandans and The Fantastic Four Will Return"].map(pick).filter(Boolean) as V[];
const shown = new Set([featured?.key, ...main.map((v) => v.key), ...returns.map((v) => v.key)]);
const rest = all.filter((v) => !shown.has(v.key)).reverse();

const date = (s: string) => new Date(s + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function TrailersPage() {
  return (
    <>
      <PageHead kicker="OFFICIAL FOOTAGE" title="Trailers" lead="Every official trailer, teaser and clip Marvel Studios has released, newest first. Videos load only when you press play." />
      <div className="mx-auto flex max-w-[1320px] flex-col gap-20 px-6">
        {featured && (
          <section aria-labelledby="final-h">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <h2 id="final-h" className="display text-5xl md:text-6xl">Final Trailer</h2>
              <span className="mono text-[12px] text-muted">{date(featured.published)}</span>
            </div>
            <Video id={featured.key} title="Avengers: Doomsday Final Trailer" big />
          </section>
        )}
        <section aria-labelledby="main-h">
          <h2 id="main-h" className="display text-4xl">Trailers &amp; clips</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {main.map((v) => (
              <li key={v.key}>
                <Video id={v.key} title={v.name} />
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-medium">{v.name}</span>
                  <span className="mono shrink-0 text-[11px] text-muted">{date(v.published)}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="ret-h">
          <h2 id="ret-h" className="display text-4xl">The “Will Return” teasers</h2>
          <p className="mt-2 text-muted">Four teasers released weekly from December 2025, each announcing who returns.</p>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {returns.map((v) => (
              <li key={v.key}>
                <Video id={v.key} title={v.name} />
                <div className="mt-3 font-medium">{v.name}</div>
                <div className="mono text-[11px] text-muted">{date(v.published)}</div>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="more-h">
          <details className="glass group rounded-3xl p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between">
              <h2 id="more-h" className="display text-3xl">Every other official video ({rest.length})</h2>
              <span className="text-muted transition group-open:rotate-180">⌄</span>
            </summary>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {rest.map((v) => (
                <li key={v.key}>
                  <Video id={v.key} title={v.name} />
                  <div className="mt-2 text-[14px] leading-snug">{v.name}</div>
                  <div className="mono text-[11px] text-muted">{v.type} · {date(v.published)}</div>
                </li>
              ))}
            </ul>
          </details>
          <div className="mt-4"><SourceLine kind="official" refText="Marvel Studios official videos, as listed by TMDB" /></div>
        </section>
      </div>
    </>
  );
}
