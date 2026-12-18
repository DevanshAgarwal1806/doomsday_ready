import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { characters, charBy, groupLabel } from "@/data/characters";
import { earthBy } from "@/data/earths";
import { bySlug } from "@/data/titles";
import { profileFor } from "@/lib/people";
import { img, tmdb } from "@/lib/tmdb";
import { SourceLine, Stamp } from "@/components/Stamp";
import { SpoilerText } from "@/components/SpoilerText";
import { DISNEY_PAGE } from "@/data/facts";
import { LongRead } from "@/components/LongRead";
import { wikiCharacter } from "@/lib/wiki";
import { fates, DD, WIKI_REF } from "@/data/doomsday";

export const dynamicParams = false;
export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/characters/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = charBy[slug];
  return c ? { title: c.alias ? `${c.alias} (${c.name})` : c.name, description: c.backstory[0], alternates: { canonical: `/characters/${slug}` } } : {};
}

export default async function CharacterPage({ params }: PageProps<"/characters/[slug]">) {
  const { slug } = await params;
  const c = charBy[slug];
  if (!c) notFound();
  const e = earthBy[c.earth];
  const photo = c.slug === "doctor-doom" ? img("/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg", "w780") : img(profileFor(c.actor), "h632");
  const last = c.appearances[c.appearances.length - 1];
  // Backstories and biographies cover the story up to Doomsday: shield them by the last title before it.
  const before = c.appearances.filter((s) => s !== DD).at(-1) ?? last;
  const fate = fates[c.slug];
  const wiki = wikiCharacter(c.slug);
  const back = img(tmdb(before)?.backdrop, "w1280");

  return (
    <article>
      <header className="relative overflow-hidden pb-16 pt-32">
        {back && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={back} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 blur-sm" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--ground),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-[1320px] items-end gap-10 px-6 md:grid-cols-[340px_1fr]">
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={`${c.actor} as ${c.alias ?? c.name}`} className="aspect-[3/4] w-full rounded-3xl object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10" style={{ boxShadow: `0 0 80px -20px ${e.color.atmosphere}` }} />
          )}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="mono rounded-full border px-2.5 py-0.5 text-[12px]" style={{ borderColor: e.color.atmosphere, color: e.color.atmosphere }}>{e.code}</span>
              <span className="text-[14px] text-muted">{groupLabel[c.group]}</span>
              {c.inDoomsdayCast && <Stamp kind="official" tilt={-2} />}
            </div>
            <h1 className="display mt-3 text-7xl md:text-9xl">{c.alias ?? c.name}</h1>
            {c.alias && <p className="mt-2 text-2xl text-ink/80">{c.name}</p>}
            <p className="mt-4 text-muted">
              {c.actor} is in Disney&apos;s official Doomsday cast{c.roleNamedByDisney ? ", credited in this role." : `. Disney's page doesn't name the role; ${c.actor} has played ${c.alias ?? c.name} on screen.`}
            </p>
            <div className="mt-2"><SourceLine kind="official" refText={DISNEY_PAGE.ref} url={DISNEY_PAGE.url} /></div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 lg:grid-cols-[1fr_380px]">
        <section className="glass-strong rounded-3xl p-8" aria-labelledby="bs-h">
          <h2 id="bs-h" className="mono text-[12px] tracking-[0.2em] text-doom-bright">BACKSTORY (ON SCREEN)</h2>
          <SpoilerText slug={before} className="serif mt-5 flex flex-col gap-4 text-[18px] leading-relaxed text-ink/90">
            {c.backstory.map((p, i) => <p key={i}>{p}</p>)}
          </SpoilerText>
          {fate && (
            <div className="mt-8 rounded-2xl border border-alarm/25 bg-alarm/[.06] p-5">
              <h3 className="mono text-[11px] tracking-[0.2em] text-alarm">IN AVENGERS: DOOMSDAY</h3>
              <SpoilerText slug={DD} as="p" className="serif mt-3 text-[17px] leading-relaxed text-ink/90">{fate}</SpoilerText>
              <p className="mt-3 text-[11px] text-muted">{WIKI_REF}. <Link href="/doomsday" className="underline underline-offset-2 hover:text-ink">The spoiler file →</Link></p>
            </div>
          )}
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="mono text-[11px] tracking-wider text-muted">ABILITIES</h3>
            <p className="mt-2">{c.powers}</p>
          </div>
          <div className="mt-6"><SourceLine kind={c.source.kind} refText={c.source.ref} /></div>
          {wiki && (
            <div className="mt-10 border-t border-line pt-8">
              <h2 className="mono text-[12px] tracking-[0.2em] text-doom-bright">FULL BIOGRAPHY</h2>
              <p className="mt-2 text-[14px] text-muted">Everything {c.alias ?? c.name} has done on screen, film by film. Major spoilers.</p>
              <div className="mt-6">
                <LongRead blocks={wiki.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs }))} slug={before} label="Read the full biography" sources={[wiki.source]} what="Biography" />
              </div>
            </div>
          )}
        </section>
        <aside className="glass rounded-3xl p-6">
          <h2 className="mono text-[12px] tracking-[0.2em] text-muted">KEY APPEARANCES</h2>
          <ol className="mt-4 flex flex-col gap-2">
            {c.appearances.map((s) => {
              const t = bySlug[s];
              const d = tmdb(s);
              return (
                <li key={s}>
                  <Link href={`/library/${s}`} className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-white/5">
                    {d?.poster && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img(d.poster, "w92")!} alt="" className="h-14 w-10 rounded object-cover" />
                    )}
                    <span>
                      <span className="block font-medium">{t?.title}</span>
                      <span className="text-[12px] text-muted">{t?.year}{s === last ? " · last seen" : ""}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </article>
  );
}
