import Link from "next/link";
import { links } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-line bg-ground-2/80">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <span className="display text-3xl">Doomsday Dossier</span>
          <p className="max-w-[46ch] text-[14px] leading-relaxed text-muted">
            An unofficial, non-commercial fan guide. Not affiliated with or endorsed by Marvel Studios or The Walt Disney Company.
            Every fact here comes from what&apos;s on screen, official Marvel/Disney text, or a named, linked quote. No fan theories.
            Some images are fan art.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-2 text-[14px]" aria-label="Footer">
          {[{ href: "/", label: "Home" }, ...links, { href: "/about", label: "Sources & about" }].map((l) => (
            <Link key={l.href} href={l.href} className="text-ink/75 hover:text-doom-bright">{l.label}</Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3 text-[13px] leading-relaxed text-muted">
          <p>
            This product uses the TMDB API but is not endorsed or certified by TMDB. Posters, stills and photos via{" "}
            <a className="underline hover:text-ink" href="https://www.themoviedb.org" target="_blank" rel="noreferrer">TMDB</a>.
          </p>
          <p>
            Earth textures by{" "}
            <a className="underline hover:text-ink" href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noreferrer">Solar System Scope</a>,{" "}
            <a className="underline hover:text-ink" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>.
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-6 py-6 text-center text-[14px] md:flex-row md:text-left">
          <p className="text-ink/80">
            Built with <span className="heartbeat inline-block text-[#ff5a6e]" aria-label="love">♥</span> by{" "}
            <a href="https://github.com/DevanshAgarwal1806" target="_blank" rel="noreferrer" className="font-semibold text-doom-bright underline decoration-doom/40 underline-offset-4 hover:decoration-doom-bright">Devansh Agarwal</a>
          </p>
          <p className="mono text-[11px] tracking-[0.15em] text-muted">4TH-YEAR STUDENT · BITS PILANI, HYDERABAD CAMPUS</p>
        </div>
      </div>
    </footer>
  );
}
