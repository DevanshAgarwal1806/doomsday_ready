import type { Metadata } from "next";
import Link from "next/link";
import { Board } from "@/components/doom/Board";
import { doomCases, doomPrimer } from "@/data/doom";
import { img } from "@/lib/tmdb";
import { SourceLine } from "@/components/Stamp";
import { SpoilerText } from "@/components/SpoilerText";
import { collection as ddCollection } from "@/data/doomsday";

export const metadata: Metadata = {
  alternates: { canonical: "/doom" },
  title: "Doom's Trail",
  description: "Every Doctor Doom appearance: First Steps, Endgame Encore, VisionQuest, the Brand New Day re-release, and what he does in Avengers: Doomsday. On-screen only.",
};

/** People Doom is SHOWN going after on screen, or named on screen as taken. */
const collection = [
  { name: "Franklin Richards", from: "Earth-828", what: "Doom sits beside him, mask in hand", slug: "the-fantastic-four-first-steps" },
  { name: "Bruce Banner", from: "Earth-616", what: "Doom says he has come to collect him", slug: "avengers-endgame-encore" },
  { name: "Wanda Maximoff", from: "Earth-616", what: "“Scarlet Witch, awaken. Your power will be mine.”", slug: "visionquest" },
  { name: "Carol Danvers", from: "Earth-616", what: "Named by Strange as one of those taken", slug: "spider-man-brand-new-day" },
  { name: "Doctor Strange & Wong", from: "Earth-616", what: "Green energy surges at them in the Sanctum", slug: "spider-man-brand-new-day" },
];

const DOOM_ART = "/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg";

export default function DoomPage() {
  return (
    <>
      <header className="relative overflow-hidden pb-20 pt-36 md:pt-44">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(DOOM_ART, "w1280")!} alt="" className="absolute right-[-10%] top-0 h-full w-auto max-w-none opacity-45 [mask-image:linear-gradient(90deg,transparent,#000_40%,#000_70%,transparent)] md:right-0" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ground)_35%,transparent)]" />
        <div className="relative mx-auto max-w-[1320px] px-6">
          <p className="mono text-[12px] tracking-[0.25em] text-alarm">CASE FILE · SUBJECT: VICTOR VON DOOM</p>
          <h1 className="display mt-3 text-7xl md:text-[10rem]">Doom&apos;s Trail</h1>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            Every time Doom has appeared on screen, in order, and nothing that isn&apos;t shown. {doomCases.length} case files, from a crib on Earth-828 to the throne of a new world. The last one is a Doomsday spoiler.
          </p>
          <div className="mt-8 grid max-w-[720px] grid-cols-3 gap-3">
            <div className="glass rounded-2xl p-4"><div className="display text-4xl">{doomCases.length}</div><div className="text-[12px] text-muted">case files</div></div>
            <div className="glass rounded-2xl p-4"><div className="display text-4xl">5</div><div className="text-[12px] text-muted">releases with Doom</div></div>
            <div className="glass rounded-2xl p-4"><div className="display text-4xl text-alarm">0</div><div className="text-[12px] text-muted">fan theories</div></div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1320px] px-6" aria-labelledby="collection-h">
        <h2 id="collection-h" className="display text-5xl">Doom&apos;s targets</h2>
        <p className="mt-2 max-w-[60ch] text-muted">Only people Doom is shown going after, or who are named on screen as taken.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collection.map((c) => (
            <li key={c.name} className="glass-strong relative flex flex-col overflow-hidden rounded-2xl p-5">
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_18px,rgb(127_240_170/.05)_18px_20px)]" aria-hidden="true" />
              <div className="relative flex flex-1 flex-col">
                <div className="mono text-[11px] text-doom-bright">{c.from}</div>
                <div className="display mt-1 text-2xl leading-tight">{c.name}</div>
                <SpoilerText slug={c.slug} as="p" className="mt-3 text-[14px] text-ink/80">{c.what}</SpoilerText>
                <Link href={`/library/${c.slug}`} className="mt-auto inline-block pt-4 text-[12px] text-muted hover:text-ink">Seen in →</Link>
              </div>
            </li>
          ))}
          <li className="relative flex flex-col overflow-hidden rounded-2xl border border-alarm/30 bg-alarm/[.06] p-5">
            <div className="mono text-[11px] text-alarm">AVENGERS: DOOMSDAY</div>
            <div className="display mt-1 text-2xl leading-tight">The full collection</div>
            <SpoilerText slug="avengers-doomsday" as="p" className="mt-3 text-[14px] text-ink/80">
              Held in magical stasis for his new world: {ddCollection.join(", ")}. (Per Wikipedia’s cast section.)
            </SpoilerText>
            <Link href="/doomsday" className="mt-auto inline-block pt-4 text-[12px] text-muted hover:text-ink">The spoiler file →</Link>
          </li>
        </ul>
      </section>

      <section className="mt-24" aria-labelledby="board-h">
        <h2 id="board-h" className="sr-only">Evidence board</h2>
        <Board />
      </section>

      <section className="mx-auto mt-24 max-w-[1320px] px-6" aria-labelledby="primer-h">
        <div className="glass-strong grid gap-8 rounded-3xl p-8 md:grid-cols-[1fr_1.3fr] md:p-12">
          <div>
            <p className="mono text-[12px] tracking-[0.25em] text-doom-bright">IN THE COMICS</p>
            <h2 id="primer-h" className="display mt-3 text-6xl">Who is Doctor Doom?</h2>
          </div>
          <div className="flex flex-col gap-4 text-[16px] leading-relaxed text-ink/85">
            <dl className="grid grid-cols-3 gap-4">
              <div><dt className="mono text-[11px] text-muted">FIRST APPEARANCE</dt><dd className="mt-1">{doomPrimer.firstAppearance}</dd></div>
              <div><dt className="mono text-[11px] text-muted">CREATED BY</dt><dd className="mt-1">{doomPrimer.creators}</dd></div>
              <div><dt className="mono text-[11px] text-muted">RULES</dt><dd className="mt-1">{doomPrimer.nation}</dd></div>
            </dl>
            <p>In Marvel Comics, Victor von Doom is the monarch of Latveria, a scientist and sorcerer, and the Fantastic Four&apos;s greatest enemy.</p>
            <p>On screen so far, Doom is played by Robert Downey Jr., as Disney&apos;s official cast list confirms.</p>
            <SourceLine kind="official" refText={doomPrimer.source.ref} url={doomPrimer.source.url} />
          </div>
        </div>
      </section>
    </>
  );
}
