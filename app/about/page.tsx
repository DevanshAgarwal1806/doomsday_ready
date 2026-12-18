import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Stamp } from "@/components/Stamp";
import { DISNEY_PAGE } from "@/data/facts";
import { lists } from "@/data/watchlists";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "Sources & about",
  description: "How this guide is sourced: on-screen events, official Marvel and Disney text, and named quotes. Fan theories appear only on the Doomsday spoiler page, always labelled.",
};

const sources = [
  { label: DISNEY_PAGE.ref, url: DISNEY_PAGE.url, use: "Synopsis, release date, rating, directors, writers, producers, cast" },
  { label: "Disney — Avengers: Endgame (Encore)", url: "https://movies.disney.com/avengers-endgame", use: "Endgame Encore re-release" },
  { label: lists[0].source!.ref, url: lists[0].source!.url, use: "The Official 15 watch list" },
  { label: "The Walt Disney Company — Daredevil: Born Again Season 2", url: "https://thewaltdisneycompany.com/news/daredevil-born-again-season-2/", use: "Season 2 synopsis" },
  { label: "The Walt Disney Company — The Punisher: One Last Kill", url: "https://thewaltdisneycompany.com/news/the-punisher-one-last-kill/", use: "Special synopsis" },
  { label: "Marvel Studios official videos (via TMDB)", url: "https://www.themoviedb.org/movie/1003596/videos", use: "Trailers, teasers, clips, announcements" },
  { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Wikipedia:Text_of_the_Creative_Commons_Attribution-ShareAlike_4.0_International_License", use: "Full plots, episode summaries and character biographies (CC BY-SA 4.0, credited per section)" },
  { label: "TMDB", url: "https://www.themoviedb.org", use: "Posters, stills, headshots, runtimes, credited characters" },
  { label: "Solar System Scope (CC BY 4.0)", url: "https://www.solarsystemscope.com/textures/", use: "Earth textures for the 3D planets" },
];

export default function AboutPage() {
  return (
    <>
      <PageHead kicker="HOW THIS GUIDE WORKS" title="Sources" lead="This is an unofficial fan guide. It&apos;s built on one rule: if Marvel hasn&apos;t shown it or said it, it isn&apos;t here." />
      <div className="mx-auto flex max-w-[1320px] flex-col gap-12 px-6">
        <section className="glass-strong rounded-3xl p-8 md:p-10" aria-labelledby="rules-h">
          <h2 id="rules-h" className="display text-4xl">Every fact carries a stamp</h2>
          <ul className="mt-6 flex flex-col gap-5">
            <li className="flex gap-4"><Stamp kind="onscreen" /><p className="text-ink/85">Shown or said in a released film, series, official trailer or clip. Plots are written in our own words and describe only what happens, not what it means.</p></li>
            <li className="flex gap-4"><Stamp kind="official" /><p className="text-ink/85">Published by Marvel Studios or Disney: the official movie page, Disney+, press releases, official videos.</p></li>
            <li className="flex gap-4"><Stamp kind="quote" /><p className="text-ink/85">On-record words from named cast or crew, linked to the original. We only add one once we&apos;ve found the original source.</p></li>
            <li className="flex gap-4"><Stamp kind="recap" /><p className="text-ink/85">Only for five 2026 titles whose full plots Marvel hasn&apos;t published (Brand New Day, VisionQuest, Wonder Man, Daredevil: Born Again S2, The Punisher: One Last Kill). We keep only plot points that at least two published recaps describe the same way, link every recap, and keep it separate from on-screen and official facts.</p></li>
            <li className="flex gap-4"><span className="stamp h-fit shrink-0" style={{ color: "#e9b44c", borderColor: "#e9b44c" }}>Theory</span><p className="text-ink/85">Only on the Doomsday spoiler file, after release. Theories and readings from fans and the entertainment press, each credited to who put it forward and linked. They are never presented as facts, and never appear anywhere else on the site.</p></li>
            <li className="flex gap-4"><span className="stamp h-fit shrink-0 text-ink/70">Wikipedia</span><p className="text-ink/85">The long-form extras: the full plot under each film, the episode-by-episode guide under each series, and the full biography on some character pages. These come from Wikipedia, credited on each section with a link to the exact revision used, under CC BY-SA 4.0. They are kept apart from the stamped facts above, and the 2026 titles keep their recap block.</p></li>
          </ul>
          <h3 className="display mt-10 text-3xl">What you won&apos;t find here</h3>
          <ul className="mt-3 list-disc pl-5 text-ink/80">
            <li>Fan theories presented as facts. Theories live only on the spoiler file, stamped and credited.</li>
            <li>Leaks and rumors.</li>
            <li>Claims about which three universes collide. The official synopsis doesn&apos;t say.</li>
            <li>Runtime or box-office numbers that Disney hasn&apos;t published.</li>
          </ul>
          <p className="mt-6 text-[14px] text-muted">
            For the 2026 scenes on Doom&apos;s Trail, we compared several published descriptions and left out any detail they disagree on. Some images on the site are fan art. Images are decoration; facts always come from the sources below.
          </p>
        </section>

        <section aria-labelledby="src-h">
          <h2 id="src-h" className="display text-4xl">Sources</h2>
          <ul className="mt-6 flex flex-col divide-y divide-[var(--line)] rounded-3xl border border-line">
            {sources.map((s) => (
              <li key={s.label} className="flex flex-col gap-1 p-5 md:flex-row md:items-center md:justify-between">
                <a href={s.url} target="_blank" rel="noreferrer" className="font-medium hover:text-doom-bright">{s.label} ↗</a>
                <span className="text-[14px] text-muted">{s.use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass rounded-3xl p-8 text-[15px] leading-relaxed text-ink/80" aria-labelledby="legal-h">
          <h2 id="legal-h" className="display text-3xl text-ink">Credits &amp; disclaimer</h2>
          <p className="mt-3">Doomsday Dossier is a non-commercial fan project. It is not affiliated with, endorsed or sponsored by Marvel Studios, The Walt Disney Company, Sony Pictures or 20th Century Studios. All characters and footage belong to their owners.</p>
          <p className="mt-3">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          <p className="mt-3">Earth textures © Solar System Scope, licensed under CC BY 4.0.</p>
          <p className="mt-3">We count anonymous visits with Vercel Web Analytics: no cookies, and nothing that identifies you. Your watch progress never leaves your device.</p>
          <p className="mt-3 text-muted">Last updated December 15, 2026.</p>
        </section>
      </div>
    </>
  );
}
