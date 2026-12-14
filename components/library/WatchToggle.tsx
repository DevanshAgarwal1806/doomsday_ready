"use client";

import { useWatch } from "@/components/providers/Providers";

export function WatchToggle({ slug }: { slug: string }) {
  const { watched, toggle } = useWatch();
  const on = watched.has(slug);
  return (
    <button
      onClick={() => toggle(slug)}
      aria-pressed={on}
      className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold transition ${on ? "bg-alarm/90 text-white" : "bg-doom text-[#04110a] hover:bg-doom-bright"}`}
    >
      {on ? "✓ Watched (unblurs spoilers)" : "Mark as watched"}
    </button>
  );
}
