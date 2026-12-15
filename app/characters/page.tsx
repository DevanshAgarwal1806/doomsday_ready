import type { Metadata } from "next";
import Link from "next/link";
import { characters, groupLabel, type Char } from "@/data/characters";
import { earthBy } from "@/data/earths";
import { profileFor } from "@/lib/people";
import { img } from "@/lib/tmdb";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  alternates: { canonical: "/characters" },
  title: "Characters",
  description: "The characters you need to know before Avengers: Doomsday, with on-screen backstories.",
};

const order: Char["group"][] = ["doom", "avengers", "new-avengers", "wakanda", "fantastic-four", "x-men", "other"];

export default function CharactersPage() {
  return (
    <>
      <PageHead kicker="WHO'S WHO" title="Characters" lead="Who's who before Doomsday. Everyone here is in Disney's official cast list; each backstory covers only what we've seen on screen." />
      <div className="mx-auto flex max-w-[1320px] flex-col gap-16 px-6">
        {order.map((g) => {
          const list = characters.filter((c) => c.group === g);
          if (!list.length) return null;
          return (
            <section key={g} aria-labelledby={`g-${g}`}>
              <h2 id={`g-${g}`} className="display text-4xl md:text-5xl">{groupLabel[g]}</h2>
              <ul className={`mt-6 grid gap-5 ${g === "doom" ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
                {list.map((c) => {
                  const p = img(profileFor(c.actor), g === "doom" ? "h632" : "w342");
                  const e = earthBy[c.earth];
                  if (g === "doom")
                    return (
                      <li key={c.slug}>
                        <Link href={`/characters/${c.slug}`} className="glass-strong group grid items-center gap-6 overflow-hidden rounded-3xl md:grid-cols-[280px_1fr]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={img("/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg", "w500")!} alt="" className="h-80 w-full object-cover object-top transition duration-700 group-hover:scale-105 md:h-[360px]" />
                          <div className="p-6 md:p-2">
                            <div className="mono text-[12px] text-alarm">THE THREAT</div>
                            <div className="display mt-2 text-6xl">{c.alias}</div>
                            <div className="mt-1 text-muted">{c.name} · played by {c.actor}</div>
                            <p className="serif mt-4 max-w-[60ch] text-lg text-ink/85">{c.backstory[0]}</p>
                            <span className="mt-4 inline-block text-doom-bright">Open the file →</span>
                          </div>
                        </Link>
                      </li>
                    );
                  return (
                    <li key={c.slug}>
                      <Link href={`/characters/${c.slug}`} className="group block">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-panel">
                          {p && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                          <span className="mono absolute left-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px]" style={{ color: e.color.atmosphere }}>{e.code}</span>
                          <div className="absolute inset-x-0 bottom-0 p-4">
                            <div className="display text-2xl leading-none group-hover:text-doom-bright">{c.alias ?? c.name}</div>
                            <div className="mt-1 text-[12px] text-ink/70">{c.alias ? `${c.name} · ` : ""}{c.actor}</div>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
