"use client";

import { useState } from "react";
import { useSpoiler, useWatch } from "@/components/providers/Providers";

/**
 * Covers the spoiler half of the Doomsday file until the reader has ticked the film as watched
 * (or turned the spoiler shield off), or asks to see it anyway. The text stays in the page, blurred,
 * so it still works without JavaScript and for search engines.
 */
export function Gate({ slug, children }: { slug: string; children: React.ReactNode }) {
  const { isHidden } = useSpoiler();
  const { toggle } = useWatch();
  const [shown, setShown] = useState(false);
  const gated = isHidden(slug) && !shown;

  return (
    <div className="relative">
      <div
        className={gated ? "pointer-events-none max-h-[860px] select-none overflow-hidden blur-xl [mask-image:linear-gradient(#000_40%,transparent)]" : ""}
        aria-hidden={gated || undefined}
        inert={gated || undefined}
      >
        {children}
      </div>
      {gated && (
        <div className="absolute inset-x-0 top-16 flex justify-center px-6">
          <div className="glass-strong w-full max-w-[560px] rounded-3xl p-8 text-center shadow-[0_40px_120px_-20px_rgba(0,0,0,.9)]">
            <p className="mono text-[12px] tracking-[0.25em] text-alarm">SPOILERS BELOW</p>
            <h2 className="display mt-3 text-5xl">Seen it yet?</h2>
            <p className="mx-auto mt-3 max-w-[42ch] text-ink/80">
              Who dies, which worlds are lost, how it ends and every credits scene. Mark the film as watched and Doomsday spoilers open up across the whole site.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={() => toggle(slug)} className="inline-flex h-12 items-center rounded-full bg-doom px-6 font-semibold text-[#04110a] transition hover:bg-doom-bright">
                I’ve seen it
              </button>
              <button onClick={() => setShown(true)} className="glass inline-flex h-12 items-center rounded-full px-6 transition hover:text-doom-bright">
                Just show me
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
