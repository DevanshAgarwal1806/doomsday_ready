import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Countdown } from "@/components/Countdown";
import { SourceLine } from "@/components/Stamp";
import { cast, facts, synopsis, ticketsUrl, DISNEY_PAGE } from "@/data/facts";
import { profileFor } from "@/lib/people";
import { img } from "@/lib/tmdb";

export const metadata: Metadata = {
  alternates: { canonical: "/release" },
  title: "Release info",
  description: "Avengers: Doomsday is out now: release date, rating, runtime, directors, the official cast, and whether there's a post-credits scene.",
};

const faq = [
  { q: "When did Avengers: Doomsday come out?", a: "December 18, 2026, exclusively in theaters. It's out now.", src: DISNEY_PAGE },
  { q: "Is there a post-credits scene?", a: "One, after the full credits, and Disney says it only plays at Infinity Vision screenings. The film's last scene comes before the credits, so everyone sees that. Details in our spoiler file.", src: { kind: "official" as const, ref: "Disney, via IGN (Dec 15, 2026), as reported by ComicBook.com", url: "https://comicbook.com/movies/news/disney-confirms-doomsday-post-credits-scene-is-exclusive-to-infinity-vision-screenings/" } },
  { q: "Will it be on Disney+ at launch?", a: "No. Disney says it releases exclusively in theaters.", src: DISNEY_PAGE },
  { q: "What is it rated?", a: "PG-13.", src: DISNEY_PAGE },
  { q: "Who directed it?", a: "Anthony Russo and Joe Russo, who also directed Captain America: The Winter Soldier, Civil War, Infinity War and Endgame.", src: DISNEY_PAGE },
  { q: "How long is it?", a: "TMDB lists 2 hours 32 minutes. Disney's own page doesn't list a runtime.", src: DISNEY_PAGE },
  { q: "What comes next?", a: "Avengers: Secret Wars, on December 17, 2027.", src: { kind: "official" as const, ref: "Disney release slate, as reported by Variety", url: "https://au.variety.com/2025/film/news/avengers-delayed-doomsday-secret-wars-december-22910/" } },
  { q: "What do I need to watch first?", a: "Disney+'s own list has 15 titles. Our watch lists start there and go deeper.", src: { kind: "official" as const, ref: "Disney+ “Countdown to Avengers: Doomsday”" } },
];

export default function ReleasePage() {
  return (
    <>
      <PageHead kicker="THE OFFICIAL WORD" title="Release" lead="Everything Disney has confirmed about Avengers: Doomsday, and nothing it hasn't.">
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <Countdown />
          <a href={ticketsUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-full bg-doom px-6 font-semibold text-[#04110a] hover:bg-doom-bright">Get tickets ↗</a>
        </div>
      </PageHead>

      <div className="mx-auto flex max-w-[1320px] flex-col gap-16 px-6">
        <section className="glass-strong grid gap-10 rounded-3xl p-8 md:grid-cols-[1.2fr_1fr] md:p-12" aria-labelledby="syn-h">
          <div>
            <h2 id="syn-h" className="mono text-[12px] tracking-[0.2em] text-doom-bright">OFFICIAL SYNOPSIS</h2>
            <blockquote className="serif mt-4 text-2xl leading-relaxed md:text-3xl">“{synopsis.excerpt}”</blockquote>
            <div className="mt-4"><SourceLine kind="official" refText={synopsis.source.ref} url={synopsis.source.url} /></div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-center">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-line pt-3">
                <dt className="mono text-[11px] uppercase tracking-wider text-muted">{f.label}</dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="cast-h">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="cast-h" className="display text-5xl">Official cast</h2>
            <SourceLine kind="official" refText={DISNEY_PAGE.ref} url={DISNEY_PAGE.url} />
          </div>
          <p className="mt-2 max-w-[70ch] text-muted">In the order Disney lists them. Roles appear only where Disney&apos;s page names them.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {cast.map((c) => {
              const p = img(profileFor(c.actor), "w185");
              return (
                <li key={c.actor} className="glass overflow-hidden rounded-2xl">
                  <div className="aspect-[4/5] bg-panel">
                    {p && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p} alt="" loading="lazy" className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="p-3">
                    <div className="font-medium leading-tight">{c.actor}</div>
                    <div className="mt-0.5 text-[12px] text-muted">{c.character ? `${c.character}${c.character2 ? ` / ${c.character2}` : ""}` : "Role not named"}</div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="glass mt-6 rounded-2xl p-5 text-[15px]">
            <span className="mono text-[11px] text-doom-bright">ALSO ANNOUNCED BY MARVEL STUDIOS · DEC 10, 2026</span>
            <p className="mt-1">Iman Vellani will return as Ms. Marvel in Avengers: Doomsday.</p>
            <div className="mt-2"><SourceLine kind="official" refText="Marvel Studios official video, Dec 10, 2026 (via TMDB)" /></div>
          </div>
        </section>

        <section aria-labelledby="faq-h">
          <h2 id="faq-h" className="display text-5xl">FAQ</h2>
          <ul className="mt-6 flex flex-col gap-3">
            {faq.map((f) => (
              <li key={f.q}>
                <details className="glass group rounded-2xl p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                    {f.q}
                    <span className="text-doom-bright transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-ink/85">{f.a}</p>
                  <div className="mt-3"><SourceLine kind={f.src.kind} refText={f.src.ref} url={"url" in f.src ? f.src.url : undefined} /></div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
