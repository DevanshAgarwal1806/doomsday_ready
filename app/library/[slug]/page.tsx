import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { titles, bySlug, franchiseLabel, kindLabel } from "@/data/titles";
import { earthBy } from "@/data/earths";
import { plots } from "@/data/plots";
import { postCreditsFor } from "@/data/postCredits";
import { doomCases } from "@/data/doom";
import { whyFor, official15 } from "@/data/watchlists";
import { tmdb, img, runtimeLabel } from "@/lib/tmdb";
import { SpoilerText } from "@/components/SpoilerText";
import { SourceLine, Stamp } from "@/components/Stamp";
import { WatchToggle } from "@/components/library/WatchToggle";
import { LongRead, EpisodeGuide } from "@/components/LongRead";
import { wikiPlot } from "@/lib/wiki";

export const dynamicParams = false;
export function generateStaticParams() {
  return titles.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/library/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = bySlug[slug];
  if (!t) return {};
  const back = img(tmdb(slug)?.backdrop, "w1280");
  const title = `${t.title} (${t.year})`;
  return {
    title,
    description: plots[slug]?.short,
    alternates: { canonical: `/library/${slug}` },
    openGraph: { type: "website", siteName: "Doomsday Dossier", title: `${title} · Doomsday Dossier`, description: plots[slug]?.short, ...(back ? { images: [{ url: back, width: 1280, height: 720 }] } : {}) },
  };
}

export default async function TitlePage({ params }: PageProps<"/library/[slug]">) {
  const { slug } = await params;
  const t = bySlug[slug];
  if (!t) notFound();
  const d = tmdb(slug);
  const p = plots[slug];
  const e = earthBy[t.earth];
  const pcs = postCreditsFor(slug);
  const doom = doomCases.filter((c) => c.titleSlug === slug);
  const story = [...titles].sort((a, b) => a.story - b.story);
  const i = story.findIndex((x) => x.slug === slug);
  const prev = story[i - 1], next = story[i + 1];
  const isOfficial = official15.includes(slug);
  const why = whyFor[slug];
  const wiki = wikiPlot(slug);

  return (
    <article>
      <header className="relative min-h-[78svh] overflow-hidden">
        {d?.backdrop && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img(d.backdrop, "original")!} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--ground)_8%,rgb(5_11_8/.55)_55%,rgb(5_11_8/.35)),linear-gradient(90deg,var(--ground),transparent_70%)]" />
        <div className="absolute inset-0" style={{ background: `radial-gradient(60% 60% at 20% 90%, ${e.color.atmosphere}30, transparent 70%)` }} />
        <div className="relative mx-auto flex min-h-[78svh] max-w-[1320px] items-end gap-8 px-6 pb-12 pt-36">
          {d?.poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img(d.poster, "w500")!} alt={`${t.title} poster`} className="hidden w-60 shrink-0 rounded-2xl shadow-[0_40px_80px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10 md:block" />
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-[14px] text-ink/80">
              <Link href="/multiverse" className="mono rounded-full border px-2.5 py-0.5 text-[12px]" style={{ borderColor: e.color.atmosphere, color: e.color.atmosphere }}>{e.code}</Link>
              <span>{franchiseLabel[t.franchise]}{t.phase ? ` · Phase ${t.phase}` : ""}</span>
              {isOfficial && <Stamp kind="official" tilt={0} className="!text-[10px]" />}
              {t.relevance === 3 && slug !== "avengers-doomsday" && <span className="mono rounded bg-doom/20 px-2 py-0.5 text-[11px] text-doom-bright">ESSENTIAL FOR DOOMSDAY</span>}
            </div>
            <h1 className="display mt-3 text-6xl md:text-8xl text-balance">{t.title}</h1>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-muted">
              <span>{t.released ? new Date(t.released + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : t.year}</span>
              <span>{kindLabel[t.kind]}{t.note ? ` · ${t.note}` : ""}</span>
              <span>{runtimeLabel(slug)}</span>
            </div>
            {d?.tagline && <p className="serif mt-4 text-xl italic text-ink/80">“{d.tagline}”</p>}
            <div className="mt-6"><WatchToggle slug={slug} /></div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col gap-10">
          <section className="glass-strong rounded-3xl p-7 md:p-9" aria-labelledby="plot-h">
            <h2 id="plot-h" className="mono text-[12px] tracking-[0.2em] text-doom-bright">THE STORY</h2>
            <p className="serif mt-4 text-2xl leading-snug">{p?.short}</p>
            <SpoilerText slug={slug} className="serif mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-ink/85">
              {p?.full.map((x, k) => <p key={k}>{x}</p>)}
              {p?.recap && (
                <div className="mt-2 border-l-2 border-[#e9b44c]/50 pl-5">
                  <h3 className="mono text-[11px] tracking-[0.2em] text-[#e9b44c]">WHAT HAPPENS · PER PUBLISHED RECAPS</h3>
                  <div className="mt-3 flex flex-col gap-4">{p.recap.text.map((x, k) => <p key={k}>{x}</p>)}</div>
                </div>
              )}
            </SpoilerText>
            <div className="mt-6">
              {p?.official ? <SourceLine kind="official" refText={p.official.ref} url={p.official.url} /> : <SourceLine kind="onscreen" refText={`${t.title} (${t.year}), summarized in our own words`} />}
              {p?.recap && (
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
                  <SourceLine kind="recap" refText="Only points that 2+ recaps agree on:" />
                  {p.recap.sources.map((s, k) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">{s.ref}{k < p.recap!.sources.length - 1 ? "," : ""}</a>
                  ))}
                </div>
              )}
            </div>
          </section>

          {wiki && (
            <section className="glass-strong rounded-3xl p-7 md:p-9" aria-labelledby="full-h">
              <h2 id="full-h" className="mono text-[12px] tracking-[0.2em] text-doom-bright">{wiki.plot ? "THE FULL PLOT" : "EPISODE BY EPISODE"}</h2>
              <p className="mt-2 text-[14px] text-muted">{wiki.plot ? "Every beat, start to finish. Major spoilers." : "What happens in each episode. Major spoilers."}</p>
              <div className="mt-6">
                {wiki.plot ? (
                  <LongRead blocks={[{ paragraphs: wiki.plot }]} slug={slug} label="Read the full plot" sources={wiki.sources} what="Plot" />
                ) : (
                  <EpisodeGuide episodes={wiki.episodes ?? []} slug={slug} sources={wiki.sources} />
                )}
              </div>
            </section>
          )}

          {slug === "avengers-doomsday" && (
            <Link href="/doomsday" className="glass-strong group flex items-center justify-between gap-4 rounded-3xl border border-alarm/25 p-7">
              <span>
                <span className="mono block text-[12px] tracking-[0.2em] text-alarm">THE SPOILER FILE</span>
                <span className="display mt-1 block text-3xl">Who dies, the worlds lost and every credits scene</span>
              </span>
              <span className="text-2xl text-muted transition group-hover:translate-x-1 group-hover:text-doom-bright" aria-hidden="true">→</span>
            </Link>
          )}

          {why && (
            <section className="glass rounded-3xl p-7" aria-labelledby="why-h">
              <h2 id="why-h" className="mono text-[12px] tracking-[0.2em] text-doom-bright">WHY IT MATTERS FOR DOOMSDAY</h2>
              <p className="mt-3 text-lg">{why}</p>
            </section>
          )}

          {doom.length > 0 && (
            <section aria-labelledby="doom-h">
              <h2 id="doom-h" className="display text-4xl">Doom sightings</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {doom.map((c) => (
                  <div key={c.no} className="glass-strong rounded-2xl p-6">
                    <div className="mono text-[12px] text-alarm">CASE {c.no} · {c.where}</div>
                    <h3 className="display mt-2 text-2xl">{c.title}</h3>
                    <SpoilerText slug={slug} as="p" className="serif mt-2 text-ink/85">{c.shown}</SpoilerText>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="pc-h">
            <h2 id="pc-h" className="display text-4xl">Credits scenes</h2>
            {pcs.length === 0 ? (
              <p className="mt-3 text-muted">{t.kind === "film" ? "No mid- or post-credits scenes recorded for this film." : "Not tracked for this title."}</p>
            ) : (
              <ol className="mt-4 flex flex-col gap-3">
                {pcs.map((pc, k) => (
                  <li key={k} className="glass rounded-2xl p-5">
                    <div className="flex items-center gap-3">
                      <span className="mono rounded bg-white/10 px-2 py-0.5 text-[11px] uppercase">{pc.type}-credits</span>
                      {pc.paidOff && <Link href={`/library/${pc.paidOff}`} className="text-[13px] text-doom-bright hover:underline">Pays off in {bySlug[pc.paidOff]?.title} →</Link>}
                    </div>
                    <SpoilerText slug={slug} as="p" className="serif mt-3 text-ink/85">{pc.shown}</SpoilerText>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-6">
          <section className="glass rounded-3xl p-6" aria-labelledby="cast-h">
            <h2 id="cast-h" className="mono text-[12px] tracking-[0.2em] text-muted">MAIN CHARACTERS</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {(d?.cast ?? []).slice(0, 10).map((c) => (
                <li key={c.name + c.character} className="flex items-center gap-3">
                  {c.profile ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img(c.profile, "w92")!} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover ring-1 ring-white/10" />
                  ) : (
                    <span className="h-12 w-12 rounded-full bg-panel" />
                  )}
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{c.character || "—"}</span>
                    <span className="block truncate text-[13px] text-muted">{c.name}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-muted">Credits via TMDB.</p>
          </section>
          <section className="glass rounded-3xl p-6">
            <h2 className="mono text-[12px] tracking-[0.2em] text-muted">UNIVERSE</h2>
            <p className="display mt-2 text-3xl" style={{ color: e.color.atmosphere }}>{e.code}</p>
            <p className="mt-2 text-[14px] text-ink/80">{e.about}</p>
            <Link href="/multiverse" className="mt-3 inline-block text-[13px] text-doom-bright hover:underline">See the multiverse →</Link>
          </section>
        </aside>
      </div>

      <nav className="mx-auto mt-16 grid max-w-[1320px] gap-4 px-6 md:grid-cols-2" aria-label="Story order">
        {prev ? (
          <Link href={`/library/${prev.slug}`} className="glass group rounded-2xl p-5">
            <span className="mono text-[11px] text-muted">← EARLIER IN THE STORY</span>
            <span className="display mt-1 block text-2xl group-hover:text-doom-bright">{prev.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/library/${next.slug}`} className="glass group rounded-2xl p-5 text-right">
            <span className="mono text-[11px] text-muted">LATER IN THE STORY →</span>
            <span className="display mt-1 block text-2xl group-hover:text-doom-bright">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
