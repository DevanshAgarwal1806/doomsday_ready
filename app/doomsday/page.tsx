import type { Metadata } from "next";
import Link from "next/link";
import { Gate } from "@/components/doomsday/Gate";
import { Collapse, type LostWorld } from "@/components/doomsday/Collapse";
import { RollCall, type FateCard } from "@/components/doomsday/RollCall";
import { Theories } from "@/components/doomsday/Theories";
import { WatchToggle } from "@/components/library/WatchToggle";
import { LongRead, WikiCredit } from "@/components/LongRead";
import { SourceLine } from "@/components/Stamp";
import { postCreditsFor } from "@/data/postCredits";
import { ticketsUrl } from "@/data/facts";
import { DD, credits, disneyOnCredits, outcome, recapSources, secretWars, wikiSource } from "@/data/doomsday";
import { rollcall } from "@/data/rollcall";
import { spotted, theories } from "@/data/theories";
import { wikiPlot } from "@/lib/wiki";
import { profileFor } from "@/lib/people";
import { img, runtimeLabel } from "@/lib/tmdb";

export const metadata: Metadata = {
  alternates: { canonical: "/doomsday" },
  title: "Avengers: Doomsday explained: ending, deaths, post-credits scene and fan theories",
  description:
    "Is there a post-credits scene in Avengers: Doomsday? Spoiler-free answer first, then the ending, who dies, the Tony Stark twist and every big fan theory, from Ant-Man in the Quantum Realm to Thor’s return.",
};

function Recaps() {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
      <SourceLine kind="recap" refText="Only what 2+ recaps agree on:" />
      {recapSources.map((s, i) => (
        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">
          {s.ref}{i < recapSources.length - 1 ? "," : ""}
        </a>
      ))}
    </span>
  );
}

function Wiki() {
  return <WikiCredit sources={[wikiSource]} what="Story details" />;
}

function SectionHead({ id, kicker, title, lead, tone = "alarm" }: { id: string; kicker: string; title: string; lead?: string; tone?: "alarm" | "gold" }) {
  return (
    <div className="mb-8">
      <p className={`mono text-[12px] tracking-[0.25em] ${tone === "gold" ? "text-[#e9b44c]" : "text-alarm"}`}>{kicker}</p>
      <h2 id={id} className="display mt-2 text-5xl md:text-7xl">{title}</h2>
      {lead && <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

/** Labels for the five ending beats in data/doomsday.ts `outcome`, in order. */
const beats = ["The truth", "The throne", "The Four", "Steve", "The last scene"];

const jumps = [
  ["#credits-answer", "Post-credits?"],
  ["#end-h", "How it ends"],
  ["#collapse-h", "Worlds lost"],
  ["#roll-h", "Roll call"],
  ["#theories-h", "Theory board"],
  ["#scenes-h", "Credits scenes"],
  ["#plot-h", "Full plot"],
] as const;

export default function DoomsdayPage() {
  const wiki = wikiPlot(DD);
  const post = postCreditsFor(DD)[0];
  // Official art: Doom over the battlefield.
  const back = img("/vEfc6KRianTgAw66NXxNtHX0zap.jpg", "w1280");
  const fates: FateCard[] = rollcall.map((f) => ({ ...f, photo: img(f.slug === "doctor-doom" ? "/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg" : profileFor(f.actor), "w342") }));
  const throne = img("/4NxnrRmI7goXMsRASwSegf50MC8.jpg", "w1280");
  const face = (name: string, actor: string, dead?: boolean) => ({ name, photo: img(profileFor(actor), "w185"), dead });
  // Story details per Wikipedia's plot (Mystique's death per TIME, as on the roll call).
  const worlds: LostWorld[] = [
    {
      name: "Peter Parker’s world", planets: ["raimi"], cause: "An antimatter bomb", by: "Erik Lehnsherr", stamp: "Lost",
      text: "A universe protected by a version of Peter Parker, played by Tobey Maguire. Peace talks with the X-Men’s world fail, war breaks out, and Erik sets off the bomb.",
      residents: [face("Peter Parker", "Tobey Maguire", true)],
    },
    {
      name: "The TVA", planets: ["tva"], cause: "Torn apart", by: "Doom", stamp: "Lost",
      text: "At the end of time, Thor and Steve find the TVA in ruins and Loki dead. Doom ripped out his World Heart, and that is what set the collapse in motion.",
      residents: [face("Loki", "Tom Hiddleston", true)],
    },
    {
      name: "Earth-10005", planets: ["10005"], cause: "Its own cannon", by: "Doom", stamp: "Lost",
      text: "The X-Men’s universe. Doom seizes the heroes’ cannons and turns the X-Men’s own on their world. Scott Summers dies buying the others time to get out.",
      residents: [face("Scott Summers", "James Marsden", true), face("Hank McCoy", "Kelsey Grammer", true), face("Kurt Wagner", "Alan Cumming", true), face("Mystique", "Rebecca Romijn", true), face("Charles Xavier", "Patrick Stewart"), face("Erik Lehnsherr", "Ian McKellen")],
    },
    {
      name: "Earth-616 & Earth-828", planets: ["616", "828"], cause: "The final incursion", by: "Doom’s ritual", stamp: "Collided",
      text: "The last two worlds collide. Xavier, Bob, Erik, Shang-Chi and Namor try to hold them apart until a witch cuts Xavier’s link to Bob. Doom sacrifices James Rogers to finish his ritual.",
      residents: [face("Thor", "Chris Hemsworth", true), face("Steve Rogers", "Chris Evans"), face("James Rogers", "Wesley Holloway", true), face("Sam Wilson", "Anthony Mackie"), face("Reed Richards", "Pedro Pascal"), face("Sue Storm", "Vanessa Kirby")],
    },
    {
      name: "Doom’s world", planets: ["828"], cause: "Doom, from what was left", by: "God Emperor Doom", stamp: "Claimed", born: true,
      text: "One world, built from the wreckage of 616 and 828. The Fantastic Four, altered, serve at his side. Steve is his prisoner. The heroes he kept are in his collection.",
      residents: [face("Reed Richards", "Pedro Pascal"), face("Sue Storm", "Vanessa Kirby"), face("Johnny Storm", "Joseph Quinn"), face("Ben Grimm", "Ebon Moss-Bachrach")],
    },
  ];

  return (
    <>
      <header className="relative overflow-hidden pb-14 pt-36 md:pt-44">
        {back && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={back} alt="" className="absolute inset-0 h-full w-full object-cover object-[70%_30%] opacity-60" fetchPriority="high" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--ground)_5%,rgb(5_11_8/.6)_60%,rgb(5_11_8/.4)),linear-gradient(90deg,var(--ground)_10%,transparent_75%)]" />
        <div className="relative mx-auto max-w-[1320px] px-6">
          <p className="mono text-[12px] tracking-[0.25em] text-alarm">THE SPOILER FILE · NOW IN THEATERS</p>
          <h1 className="display mt-3 max-w-[12ch] text-7xl md:text-9xl">Seen Doomsday?</h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink/80">
            Then let’s talk about it. How it ends, who’s gone, the Tony Stark twist, and {theories.length} theories about what it all means, from Ant-Man in the Quantum Realm to Thor’s way back. Judge them yourself.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WatchToggle slug={DD} />
            <span className="max-w-[40ch] text-[13px] text-muted">Marking it watched opens up Doomsday spoilers across the site: character pages, the multiverse map and Doom’s Trail.</span>
          </div>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="On this page">
            {jumps.map(([href, label]) => (
              <a key={href} href={href} className="rounded-full border border-white/10 bg-black/30 px-3.5 py-1.5 text-[13px] text-ink/80 backdrop-blur transition hover:border-white/30 hover:text-ink">{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1320px] flex-col gap-16 px-6">
        {/* ── Spoiler-free ── */}
        <section id="credits-answer" className="grid scroll-mt-28 gap-5 lg:grid-cols-[1.4fr_1fr_1fr]" aria-label="Spoiler-free answers">
          <div className="glass-strong rounded-3xl p-7 md:p-8">
            <p className="mono text-[11px] tracking-[0.2em] text-doom-bright">NO SPOILERS · IS THERE A POST-CREDITS SCENE?</p>
            <h2 className="display mt-3 text-4xl leading-tight">{credits.verdict}</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {credits.points.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-doom-bright" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-2">
              <SourceLine kind="official" refText={disneyOnCredits.ref} url={disneyOnCredits.url} />
              <Recaps />
            </div>
          </div>
          <div className="glass rounded-3xl p-7">
            <p className="mono text-[11px] tracking-[0.2em] text-muted">THE FILM</p>
            <dl className="mt-4 flex flex-col gap-4">
              <div><dt className="text-[12px] text-muted">In theaters since</dt><dd className="display text-3xl">December 18, 2026</dd></div>
              {runtimeLabel(DD) && <div><dt className="text-[12px] text-muted">Runtime (TMDB)</dt><dd className="display text-3xl">{runtimeLabel(DD)}</dd></div>}
              <div><dt className="text-[12px] text-muted">Rated</dt><dd className="display text-3xl">PG-13</dd></div>
            </dl>
            <a href={ticketsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-11 items-center rounded-full bg-doom px-5 font-semibold text-[#04110a] hover:bg-doom-bright">Get tickets ↗</a>
          </div>
          <div className="glass rounded-3xl p-7">
            <p className="mono text-[11px] tracking-[0.2em] text-muted">WHAT’S NEXT</p>
            <p className="display mt-4 text-4xl leading-tight">Avengers: Secret Wars</p>
            <p className="display mt-1 text-3xl text-doom-bright">{secretWars.date}</p>
            <p className="mt-3 text-[14px] text-ink/75">The next Avengers film, on Disney’s release slate.</p>
            <div className="mt-4"><SourceLine kind="official" refText={secretWars.source.ref} url={secretWars.source.url} /></div>
          </div>
        </section>

        {/* ── Spoilers ── */}
        <Gate slug={DD}>
          <div className="flex flex-col gap-24">
            {/* The ending */}
            <section aria-labelledby="end-h" className="scroll-mt-28">
              <div className="relative -mx-6 overflow-hidden md:mx-0 md:rounded-[2rem]">
                {throne && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={throne} alt="Doom alone on his throne (official still)" loading="lazy" className="h-[78vh] max-h-[760px] min-h-[480px] w-full object-cover object-[50%_45%]" />
                )}
                <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--ground)_4%,rgb(5_11_8/.55)_42%,transparent_70%)]" />
                <div className="absolute inset-x-0 bottom-0 px-6 pb-8 md:px-12 md:pb-12">
                  <p className="mono text-[12px] tracking-[0.25em] text-alarm">SPOILERS · THE ENDING</p>
                  <h2 id="end-h" className="display mt-2 text-[5.5rem] leading-[0.8] md:text-[11rem]">Doom wins.</h2>
                  <p className="serif mt-4 max-w-[44ch] text-lg leading-snug text-ink/85 md:text-2xl">He caused the collapse, and he’s the only one left standing: God Emperor of the one world that remains.</p>
                </div>
              </div>
              <ol className="mt-4 md:mt-8">
                {outcome.map((x, i) => (
                  <li key={i} className="grid gap-2 border-b border-white/10 py-6 md:grid-cols-[220px_1fr] md:gap-10 md:py-7">
                    <span className="mono pt-1 text-[11px] tracking-[0.2em] text-alarm">{beats[i]?.toUpperCase()}</span>
                    <p className="serif max-w-[64ch] text-[18px] leading-relaxed text-ink/90 md:text-[20px]">{i === 0 ? x.replace(/^Doom wins\. /, "") : x}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-3"><Wiki /></div>
            </section>

            <section aria-labelledby="collapse-h" className="scroll-mt-28">
              <SectionHead id="collapse-h" kicker="IN THE ORDER THEY FALL" title="Worlds lost" lead="Every world the film destroys, and the one it leaves behind." />
              <Collapse worlds={worlds} />
              <div className="mt-2"><Wiki /></div>
            </section>

            <section aria-labelledby="roll-h" className="scroll-mt-28">
              <SectionHead id="roll-h" kicker="WHERE EVERYONE ENDS UP" title="Roll call" lead="Tap a card to flip it. Filter by fate. Cards marked “debated” have theories arguing with them." />
              <RollCall fates={fates} />
            </section>

            <section aria-labelledby="theories-h" className="scroll-mt-28">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#e9b44c]/25 bg-[radial-gradient(70%_90%_at_10%_0%,rgb(233_180_76/.14),transparent_60%),#0b100c] p-6 md:p-10">
                <SectionHead
                  id="theories-h"
                  tone="gold"
                  kicker="THE THEORY BOARD"
                  title="What does it all mean?"
                  lead={`${theories.length} theories from fans and the entertainment press, with the clues behind them and who put them forward. None of it is confirmed. Buy it or doubt it, and see what kind of theorist you are.`}
                />
                <Theories />
              </div>
            </section>

            <section aria-labelledby="scenes-h" className="scroll-mt-28">
              <SectionHead id="scenes-h" kicker="DON’T LEAVE YET" title="The credits scenes" />
              <ol className="grid gap-4 md:grid-cols-3">
                <li className="glass-strong flex flex-col rounded-3xl p-6">
                  <p className="mono text-[11px] tracking-[0.15em] text-doom-bright">01 · BEFORE THE CREDITS · EVERYONE</p>
                  <p className="display mt-3 text-3xl">A Stark falls from the sky</p>
                  <p className="serif mt-2 text-[16px] leading-relaxed text-ink/90">A small Stark Solutions pod crash-lands on Doom’s new world. Inside is a variant of Tony Stark, played by Robert Downey Jr., who survived an incursion.</p>
                  <a href="#theories-stark" className="mt-auto pt-4 text-[13px] text-[#e9b44c] hover:underline">Who is he? 4 theories →</a>
                </li>
                <li className="glass-strong flex flex-col rounded-3xl p-6">
                  <p className="mono text-[11px] tracking-[0.15em] text-doom-bright">02 · DURING THE CREDITS</p>
                  <p className="display mt-3 text-3xl">For our Professor</p>
                  <p className="serif mt-2 text-[16px] leading-relaxed text-ink/90">A dedication to Patrick Stewart, Marvel’s Professor X, who died in October 2026. Doomsday is his final film.</p>
                </li>
                <li className="flex flex-col rounded-3xl border border-alarm/30 bg-alarm/[.07] p-6">
                  <p className="mono text-[11px] tracking-[0.15em] text-alarm">03 · AFTER THE CREDITS · INFINITY VISION ONLY</p>
                  <p className="display mt-3 text-3xl">Red Hulks, riding dinosaurs</p>
                  <p className="serif mt-2 text-[16px] leading-relaxed text-ink/90">{post?.shown.replace(/^Infinity Vision screenings only\. /, "")}</p>
                  <a href="#theories-credits" className="mt-auto pt-4 text-[13px] text-[#e9b44c] hover:underline">What’s it setting up? 5 theories →</a>
                </li>
              </ol>
              <div className="mt-4 flex flex-col gap-2">
                <Recaps />
                <SourceLine kind="official" refText={`Infinity Vision only: ${disneyOnCredits.ref}`} url={disneyOnCredits.url} />
              </div>

              <h3 className="display mt-14 text-4xl">Details people spotted</h3>
              <p className="mt-2 text-[14px] text-muted">Small moments reported in recaps. We haven’t seen the film ourselves, so each one says who reported it.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {spotted.map((x) => (
                  <li key={x.text} className="flex flex-col rounded-2xl border border-white/[.08] bg-[#0c1511] p-5">
                    <svg width="22" height="22" viewBox="0 0 24 24" className="text-[#e9b44c]" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>
                    <p className="mt-2 text-[15px] leading-snug text-ink/90">{x.text}</p>
                    <p className="mt-auto pt-3 text-[11px] text-muted">
                      Reported by{" "}
                      {x.by.map((b, k) => (
                        <span key={b.url}>
                          <a href={b.url} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">{b.outlet}</a>
                          {k < x.by.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {wiki?.plot && (
              <section className="glass-strong scroll-mt-28 rounded-3xl p-7 md:p-10" aria-labelledby="plot-h">
                <h2 id="plot-h" className="display text-5xl">The full plot</h2>
                <p className="mt-2 text-[14px] text-muted">Start to finish. Wikipedia’s summary is still being edited this week; we’ll keep it up to date.</p>
                <div className="mt-6">
                  <LongRead blocks={[{ paragraphs: wiki.plot }]} label="Read the full plot" sources={wiki.sources} what="Plot" />
                </div>
              </section>
            )}

            <nav className="grid gap-4 md:grid-cols-3" aria-label="More on Doomsday">
              <Link href={`/library/${DD}`} className="glass group rounded-2xl p-5">
                <span className="mono text-[11px] text-muted">LIBRARY</span>
                <span className="display mt-1 block text-2xl group-hover:text-doom-bright">The film’s page, cast and credits →</span>
              </Link>
              <Link href="/doom" className="glass group rounded-2xl p-5">
                <span className="mono text-[11px] text-muted">DOOM’S TRAIL</span>
                <span className="display mt-1 block text-2xl group-hover:text-doom-bright">Every Doom sighting, up to the throne →</span>
              </Link>
              <Link href="/new-here" className="glass group rounded-2xl p-5">
                <span className="mono text-[11px] text-muted">CATCHING UP?</span>
                <span className="display mt-1 block text-2xl group-hover:text-doom-bright">The story so far, in 10 minutes →</span>
              </Link>
            </nav>
          </div>
        </Gate>
      </div>
    </>
  );
}
