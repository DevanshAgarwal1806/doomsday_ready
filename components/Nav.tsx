"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSpoiler } from "@/components/providers/Providers";
import { Search } from "@/components/Search";
import { Countdown } from "@/components/Countdown";
import { links } from "@/lib/nav";
import { useScrollLock } from "@/lib/scrollLock";

function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      <path d="M14 1.5 L25.5 8 V20 L14 26.5 L2.5 20 V8 Z" fill="none" stroke="var(--doom-bright)" strokeWidth="1.8" />
      <path d="M8.5 11.5 H19.5 M8.5 16 H19.5 M14 11.5 V22" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

function Shield({ on }: { on: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1 L14 3.5 V8 C14 11.5 11.4 14 8 15 C4.6 14 2 11.5 2 8 V3.5 Z" fill={on ? "var(--doom)" : "none"} fillOpacity={0.25} stroke="var(--doom-bright)" strokeWidth="1.6" />
    </svg>
  );
}

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, setMode } = useSpoiler();
  const isActive = (href: string) => path === href || path.startsWith(href + "/");
  useScrollLock(open);

  // Close the drawer when the route changes.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(false); setSearch((s) => !s); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  const openSearch = () => { setOpen(false); setSearch(true); };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
        <nav
          className={`mx-auto flex max-w-[1296px] items-center gap-3 rounded-full border py-2 pl-3 pr-2 md:gap-4 transition-all duration-500 ${scrolled ? "glass-strong border-white/10 !bg-[#07110c]/85 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
          aria-label="Main"
        >
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Doomsday Dossier home">
            <Logo />
            <span className="display whitespace-nowrap text-[20px] tracking-wide sm:text-[22px]">Doomsday Dossier</span>
          </Link>

          <div className="ml-4 hidden flex-1 items-center gap-0.5 2xl:flex">
            {links.filter((l) => !l.drawerOnly).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[14px] transition ${l.accent ? `border border-doom/40 text-doom-bright ${isActive(l.href) ? "bg-doom/15" : "hover:border-doom/70 hover:bg-doom/10"}` : l.spoiler ? `ml-1 border border-alarm/40 text-[#ff8a8d] ${isActive(l.href) ? "bg-alarm/15" : "hover:border-alarm/70 hover:bg-alarm/10"}` : isActive(l.href) ? "bg-white/10 text-doom-bright" : "text-ink/75 hover:bg-white/5 hover:text-ink"}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={openSearch}
              className="glass hidden h-11 items-center gap-2.5 rounded-full px-4 text-[14px] text-ink/80 hover:text-ink sm:flex 2xl:w-11 2xl:justify-center 2xl:px-0"
              title="Search (Ctrl K)"
              aria-label="Search"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M11 11 L15 15" stroke="currentColor" strokeWidth="1.7" /></svg>
              <span className="2xl:hidden">Search</span>
              <kbd className="mono rounded border border-white/15 px-1.5 text-[11px] text-muted 2xl:hidden">Ctrl K</kbd>
            </button>
            <button
              onClick={() => setMode(mode === "smart" ? "off" : "smart")}
              className="glass flex h-11 items-center gap-2 rounded-full px-4 text-[14px] 2xl:w-11 2xl:justify-center 2xl:px-0"
              aria-pressed={mode === "smart"}
              aria-label={`Spoilers ${mode === "smart" ? "shielded" : "visible"}`}
              title={mode === "smart" ? "Plots and post-credit scenes stay hidden until you tick a title as watched" : "Everything is visible"}
            >
              <Shield on={mode === "smart"} />
              <span className="hidden sm:inline 2xl:hidden">Spoilers {mode === "smart" ? "shielded" : "visible"}</span>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="glass flex h-11 w-11 items-center justify-center rounded-full 2xl:hidden"
              aria-expanded={open}
              aria-controls="side-menu"
              aria-label="Open menu"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4.5 H16 M2 9 H16 M6 13.5 H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Side drawer (phones, tablets, laptops) */}
      <div className={`fixed inset-0 z-[60] 2xl:hidden ${open ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-[#020604]/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        />
        <aside
          id="side-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,420px)] flex-col border-l border-white/10 bg-[#07110c]/95 shadow-[-30px_0_80px_-20px_rgb(0_0_0/.8)] backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-doom-bright/50 to-transparent" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgb(79_191_126/.18),transparent)] blur-2xl" aria-hidden="true" />

          <div className="flex items-center justify-between px-6 pb-2 pt-5">
            <span className="mono text-[11px] tracking-[0.3em] text-muted">THE DOSSIER</span>
            <button onClick={() => setOpen(false)} className="glass flex h-11 w-11 items-center justify-center rounded-full" aria-label="Close menu">
              <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3 L15 15 M15 3 L3 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>

          <nav data-lenis-prevent className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-2" aria-label="Sections">
            <ol className="flex flex-col">
              {links.map((l, i) => {
                const active = isActive(l.href);
                return (
                  <li
                    key={l.href}
                    className={`transition-[opacity,transform] duration-500 ease-out ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
                    style={{ transitionDelay: open ? `${90 + i * 35}ms` : "0ms" }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors ${active ? "bg-white/[.06]" : "hover:bg-white/[.04]"}`}
                    >
                      <span className={`absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-doom-bright transition-opacity ${active ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
                      <span className={`mono w-6 shrink-0 text-[11px] ${active ? "text-doom-bright" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className={`display text-[28px] leading-none ${active ? "text-doom-bright" : "text-ink"}`}>{l.label}</span>
                        <span className="mt-1 flex items-center gap-2 truncate text-[13px] text-muted">{l.accent && <span className="mono shrink-0 rounded border border-doom/40 px-1.5 text-[10px] tracking-widest text-doom-bright">START HERE</span>}{l.spoiler && <span className="mono shrink-0 rounded border border-alarm/50 px-1.5 text-[10px] tracking-widest text-[#ff8a8d]">SPOILERS</span>}{l.sub}</span>
                      </span>
                      <span className={`shrink-0 text-lg transition-transform group-hover:translate-x-1 ${active ? "text-doom-bright" : "text-muted"}`} aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div
            className={`flex flex-col gap-3 border-t border-white/[.07] px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: open ? "380ms" : "0ms" }}
          >
            <button onClick={openSearch} className="glass flex h-12 items-center gap-3 rounded-full px-5 text-left text-[15px] text-ink/85 hover:text-ink">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="text-doom-bright"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M11 11 L15 15" stroke="currentColor" strokeWidth="1.7" /></svg>
              Search titles, heroes, actors…
            </button>
            <button
              onClick={() => setMode(mode === "smart" ? "off" : "smart")}
              aria-pressed={mode === "smart"}
              className="glass flex h-12 items-center gap-3 rounded-full px-5 text-left text-[15px]"
            >
              <Shield on={mode === "smart"} />
              <span className="flex-1">Spoilers {mode === "smart" ? "shielded" : "visible"}</span>
              <span className={`relative h-6 w-10 rounded-full transition-colors ${mode === "smart" ? "bg-doom" : "bg-white/15"}`} aria-hidden="true">
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${mode === "smart" ? "left-5" : "left-1"}`} />
              </span>
            </button>
            <div className="mt-1 flex items-end justify-between gap-4">
              <div>
                <p className="mono text-[10px] tracking-[0.25em] text-muted">IN THEATERS SINCE</p>
                <p className="display mt-1 whitespace-nowrap text-xl">Dec 18, 2026</p>
              </div>
              <div className="origin-bottom-right scale-[.8]"><Countdown size="sm" /></div>
            </div>
          </div>
        </aside>
      </div>

      {search && <Search open onClose={() => setSearch(false)} />}
    </>
  );
}
