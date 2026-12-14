"use client";

import { useState } from "react";
import { useSpoiler } from "@/components/providers/Providers";
import { bySlug } from "@/data/titles";

/** Blurs its children if the spoiler shield is on and `slug` isn't ticked as watched. Click to reveal. */
export function SpoilerText({ slug, children, as: Tag = "div", className = "" }: { slug?: string; children: React.ReactNode; as?: "div" | "p" | "span"; className?: string }) {
  const { isHidden } = useSpoiler();
  const [shown, setShown] = useState(false);
  const hidden = isHidden(slug) && !shown;
  if (!hidden) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag className={`relative ${className}`}>
      <span className="spoiler block" aria-hidden="true">{children}</span>
      <button
        onClick={() => setShown(true)}
        className="absolute inset-0 flex items-center justify-center"
        aria-label={`Reveal spoiler for ${slug ? bySlug[slug]?.title : "this"}`}
      >
        <span className="glass rounded-full px-4 py-1.5 text-[13px]">
          Spoiler for <em className="not-italic text-doom-bright">{slug ? bySlug[slug]?.title : "this title"}</em> · tap to reveal
        </span>
      </button>
    </Tag>
  );
}
