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
            Every fact here comes from what&apos;s on screen, official Marvel/Disney text, or a named, linked quote. Fan theories appear only on the spoiler file, always labelled.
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
            <a href="https://www.linkedin.com/in/devansh-agarwal-154783288/" target="_blank" rel="noreferrer" className="font-semibold text-doom-bright underline decoration-doom/40 underline-offset-4 hover:decoration-doom-bright">Devansh Agarwal</a>
            <span className="ml-3 inline-flex translate-y-[3px] items-center gap-1.5">
              <a href="https://www.linkedin.com/in/devansh-agarwal-154783288/" target="_blank" rel="noreferrer" aria-label="Devansh Agarwal on LinkedIn" title="LinkedIn" className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink/70 transition hover:border-doom hover:text-doom-bright">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4V9.5Z" /></svg>
              </a>
              <a href="https://github.com/DevanshAgarwal1806" target="_blank" rel="noreferrer" aria-label="Devansh Agarwal on GitHub" title="GitHub" className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink/70 transition hover:border-doom hover:text-doom-bright">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /></svg>
              </a>
            </span>
          </p>
          <p className="mono text-[11px] tracking-[0.15em] text-muted">4TH-YEAR STUDENT · BITS PILANI, HYDERABAD CAMPUS</p>
        </div>
      </div>
    </footer>
  );
}
