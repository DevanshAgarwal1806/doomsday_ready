import type { Metadata } from "next";
import Link from "next/link";
import { Gate } from "@/components/doomsday/Gate";
import { WatchToggle } from "@/components/library/WatchToggle";
import { LongRead, WikiCredit } from "@/components/LongRead";
import { SourceLine } from "@/components/Stamp";
import { charBy } from "@/data/characters";
import { postCreditsFor } from "@/data/postCredits";
import { ticketsUrl } from "@/data/facts";
import { DD, collection, credits, disneyOnCredits, fallen, outcome, recapSources, secretWars, wikiSource, worldsLost } from "@/data/doomsday";
import { wikiPlot } from "@/lib/wiki";
import { profileFor } from "@/lib/people";
import { img, runtimeLabel } from "@/lib/tmdb";

export const metadata: Metadata = {
  alternates: { canonical: "/doomsday" },
  title: "Avengers: Doomsday explained: ending, deaths and post-credits scenes",
  description:
    "Is there a post-credits scene in Avengers: Doomsday? Spoiler-free answer first, then the ending, who dies, the worlds lost and every credits scene. Spoilers stay covered until you ask.",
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

function Face({ name, slug }: { name: string; slug?: string }) {
  const c = slug ? charBy[slug] : undefined;
  const p = c ? (c.slug === "doctor-doom" ? null : img(profileFor(c.actor), "w185")) : null;
  return p ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover grayscale ring-1 ring-white/10" />
  ) : (
    <span className="display flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/5 text-2xl text-muted ring-1 ring-white/10" aria-hidden="true">
      {name.split(" ").map((x) => x[0]).join("").slice(0, 2)}
    </span>
  );
}

export default function DoomsdayPage() {
  const wiki = wikiPlot(DD);
  const post = postCreditsFor(DD)[0];
  // Official art: Doom over the battlefield.
  const back = img("/vEfc6KRianTgAw66NXxNtHX0zap.jpg", "w1280");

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
            The spoiler-free answers come first. Below them: how it ends, who dies, the worlds that are lost and every credits scene. That part stays covered until you say so.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WatchToggle slug={DD} />
            <span className="max-w-[40ch] text-[13px] text-muted">Marking it watched opens up Doomsday spoilers across the site: character pages, the multiverse map and Doom’s Trail.</span>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1320px] flex-col gap-16 px-6">
        {/* ── Spoiler-free ── */}
        <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]" aria-label="Spoiler-free answers">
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
          <div className="flex flex-col gap-16">
            <section className="glass-strong rounded-3xl p-7 md:p-10" aria-labelledby="end-h">
              <p className="mono text-[12px] tracking-[0.2em] text-alarm">SPOILERS</p>
              <h2 id="end-h" className="display mt-2 text-5xl md:text-6xl">How it ends</h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-2">
                {outcome.map((x, i) => (
                  <li key={i} className="flex gap-4 rounded-2xl border border-white/[.07] bg-black/25 p-5">
                    <span className="display w-10 shrink-0 text-3xl leading-none text-alarm">{String(i + 1).padStart(2, "0")}</span>
                    <p className="serif text-[17px] leading-relaxed text-ink/90">{x}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-5"><Wiki /></div>
            </section>

            <section aria-labelledby="fallen-h">
              <h2 id="fallen-h" className="display text-5xl">Who dies</h2>
              <p className="mt-2 max-w-[60ch] text-muted">Only deaths that Wikipedia’s plot summary states. Anything it doesn’t say isn’t listed.</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {fallen.map((f) => {
                  const inner = (
                    <>
                      <Face name={f.name} slug={f.slug} />
                      <span className="min-w-0">
                        <span className="display block text-2xl leading-tight">{f.name}</span>
                        <span className="mt-1 block text-[14px] leading-snug text-ink/75">{f.how}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={f.name}>
                      {f.slug ? (
                        <Link href={`/characters/${f.slug}`} className="glass flex h-full items-center gap-4 rounded-2xl p-4 transition hover:border-doom/40">{inner}</Link>
                      ) : (
                        <div className="glass flex h-full items-center gap-4 rounded-2xl p-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4"><Wiki /></div>
            </section>

            <section className="grid gap-5 lg:grid-cols-[1.3fr_1fr]" aria-label="Worlds and captives">
              <div className="glass-strong rounded-3xl p-7 md:p-8">
                <h2 className="display text-4xl">The worlds that are lost</h2>
                <ol className="relative mt-6 flex flex-col gap-5 border-l border-alarm/30 pl-6">
                  {worldsLost.map((x) => (
                    <li key={x.name} className="relative">
                      <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-alarm shadow-[0_0_12px_#e5484d]" aria-hidden="true" />
                      <p className="display text-2xl">{x.name}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{x.how}</p>
                    </li>
                  ))}
                </ol>
                <Link href="/multiverse" className="mt-6 inline-block text-[13px] text-doom-bright hover:underline">See the multiverse map →</Link>
              </div>
              <div className="glass rounded-3xl p-7 md:p-8">
                <h2 className="display text-4xl">Doom’s collection</h2>
                <p className="mt-2 text-[14px] text-muted">Heroes Doom holds in magical stasis, to be given new lives in his new world.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {collection.map((x) => (
                    <li key={x} className="rounded-full border border-doom/30 bg-doom/10 px-3 py-1.5 text-[14px] text-ink/90">{x}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[14px] text-ink/75">Doom also captures the team that storms his fortress in Latveria, and Steve Rogers.</p>
                <div className="mt-4"><Wiki /></div>
                <Link href="/doom" className="mt-4 inline-block text-[13px] text-doom-bright hover:underline">Doom’s Trail, case file 09 →</Link>
              </div>
            </section>

            <section className="glass-strong rounded-3xl p-7 md:p-10" aria-labelledby="credits-h">
              <h2 id="credits-h" className="display text-5xl">The credits scenes</h2>
              <ol className="mt-6 grid gap-4 md:grid-cols-3">
                <li className="rounded-2xl border border-white/[.07] bg-black/25 p-5">
                  <p className="mono text-[11px] tracking-[0.15em] text-doom-bright">BEFORE THE CREDITS · EVERY SCREENING</p>
                  <p className="serif mt-3 text-[16px] leading-relaxed text-ink/90">A small Stark Solutions pod crash-lands on Doom’s new world. Inside is a variant of Tony Stark, played by Robert Downey Jr., who survived an incursion.</p>
                </li>
                <li className="rounded-2xl border border-white/[.07] bg-black/25 p-5">
                  <p className="mono text-[11px] tracking-[0.15em] text-doom-bright">DURING THE CREDITS</p>
                  <p className="serif mt-3 text-[16px] leading-relaxed text-ink/90">A dedication to Patrick Stewart, Marvel’s Professor X, who died in October 2026.</p>
                </li>
                <li className="rounded-2xl border border-alarm/25 bg-alarm/[.06] p-5">
                  <p className="mono text-[11px] tracking-[0.15em] text-alarm">AFTER THE CREDITS · INFINITY VISION ONLY</p>
                  <p className="serif mt-3 text-[16px] leading-relaxed text-ink/90">{post?.shown.replace(/^Infinity Vision screenings only\. /, "")}</p>
                </li>
              </ol>
              <div className="mt-5 flex flex-col gap-2">
                <Recaps />
                <SourceLine kind="official" refText={`Infinity Vision only: ${disneyOnCredits.ref}`} url={disneyOnCredits.url} />
              </div>
            </section>

            {wiki?.plot && (
              <section className="glass-strong rounded-3xl p-7 md:p-10" aria-labelledby="plot-h">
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
              <Link href="/characters" className="glass group rounded-2xl p-5">
                <span className="mono text-[11px] text-muted">CHARACTERS</span>
                <span className="display mt-1 block text-2xl group-hover:text-doom-bright">What happens to each of them →</span>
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
