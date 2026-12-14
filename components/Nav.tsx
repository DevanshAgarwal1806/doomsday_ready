"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSpoiler } from "@/components/providers/Providers";
import { Search } from "@/components/Search";
import { links } from "@/lib/nav";



export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, setMode } = useSpoiler();

  // Close the mobile menu when the route changes.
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch((s) => !s); }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
        <nav
          className={`mx-auto flex max-w-[1296px] items-center gap-3 rounded-full border py-2 pl-3 pr-2 md:gap-4 transition-all duration-500 ${scrolled || open ? "glass-strong border-white/10 !bg-[#07110c]/85 backdrop-blur-xl" : "border-transparent bg-transparent"}`}
          aria-label="Main"
        >
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Doomsday Dossier home">
            <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
              <path d="M14 1.5 L25.5 8 V20 L14 26.5 L2.5 20 V8 Z" fill="none" stroke="var(--doom-bright)" strokeWidth="1.8" />
              <path d="M8.5 11.5 H19.5 M8.5 16 H19.5 M14 11.5 V22" stroke="var(--ink)" strokeWidth="2" />
            </svg>
            <span className="display whitespace-nowrap text-[20px] tracking-wide sm:text-[22px]">Doomsday Dossier</span>
          </Link>

          <div className="ml-4 hidden flex-1 items-center gap-0.5 2xl:flex">
            {links.map((l) => {
              const active = path === l.href || path.startsWith(l.href + "/");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[14px] transition ${active ? "bg-white/10 text-doom-bright" : "text-ink/75 hover:text-ink hover:bg-white/5"}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setSearch(true)}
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
              className="glass flex h-11 items-center gap-2 rounded-full px-4 text-[14px]"
              aria-pressed={mode === "smart"}
              title={mode === "smart" ? "Plots and post-credit scenes stay hidden until you tick a title as watched" : "Everything is visible"}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1 L14 3.5 V8 C14 11.5 11.4 14 8 15 C4.6 14 2 11.5 2 8 V3.5 Z" fill={mode === "smart" ? "var(--doom)" : "none"} fillOpacity={0.25} stroke="var(--doom-bright)" strokeWidth="1.6" />
              </svg>
              <span className="hidden sm:inline">Spoilers {mode === "smart" ? "shielded" : "visible"}</span>
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="glass flex h-11 w-11 items-center justify-center rounded-full 2xl:hidden"
              aria-expanded={open}
              aria-label="Menu"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                {open ? <path d="M3 3 L15 15 M15 3 L3 15" stroke="currentColor" strokeWidth="1.8" /> : <path d="M2 4.5 H16 M2 9 H16 M2 13.5 H16" stroke="currentColor" strokeWidth="1.8" />}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="glass-strong mx-auto mt-2 grid max-w-[1296px] grid-cols-2 gap-1 rounded-2xl p-2 sm:grid-cols-3 2xl:hidden">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`display rounded-xl px-4 py-3 text-2xl hover:bg-white/5 ${path === l.href || path.startsWith(l.href + "/") ? "text-doom-bright" : ""}`}>
                {l.label}
              </Link>
            ))}
            <button onClick={() => setSearch(true)} className="col-span-2 rounded-xl px-4 py-3 text-left text-ink/80 hover:bg-white/5 sm:col-span-3">Search everything…</button>
          </div>
        )}
      </header>
      {search && <Search open onClose={() => setSearch(false)} />}
    </>
  );
}
