"use client";

import { useState } from "react";

/** Click-to-load YouTube (privacy-enhanced). Nothing loads from YouTube until you press play. */
export function Video({ id, title, big = false }: { id: string; title: string; big?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`group relative aspect-video overflow-hidden rounded-2xl bg-black ${big ? "shadow-[0_40px_100px_-30px_rgba(79,191,126,.45)]" : ""}`}>
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button onClick={() => setOn(true)} className="absolute inset-0 h-full w-full" aria-label={`Play ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
          <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(0_0_0/.7),transparent_60%)]" />
          <span className="scanlines absolute inset-0" />
          <span className={`glass absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition group-hover:scale-110 ${big ? "h-24 w-24" : "h-14 w-14"}`}>
            <svg width={big ? 30 : 18} height={big ? 30 : 18} viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5 L17 10 L6 16.5 Z" fill="#eef1ec" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
