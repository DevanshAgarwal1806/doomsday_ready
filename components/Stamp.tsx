import type { SourceKind } from "@/data/types";

const styles: Record<SourceKind | "watched", { label: string; cls: string }> = {
  onscreen: { label: "On screen", cls: "text-onscreen" },
  official: { label: "Official", cls: "text-official" },
  quote: { label: "Quoted", cls: "text-quoted" },
  watched: { label: "Watched", cls: "text-alarm" },
};

export function Stamp({ kind, tilt = -3, className = "" }: { kind: SourceKind | "watched"; tilt?: number; className?: string }) {
  const s = styles[kind];
  return (
    <span className={`stamp ${s.cls} ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      {s.label}
    </span>
  );
}

/** Small source line with stamp + link, used under every fact block. */
export function SourceLine({ kind, refText, url }: { kind: SourceKind; refText: string; url?: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-[12px] text-muted">
      <Stamp kind={kind} tilt={0} className="!text-[10px] !px-1.5 !py-0" />
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" className="underline decoration-muted/40 underline-offset-2 hover:text-ink">
          {refText}
        </a>
      ) : (
        <span>{refText}</span>
      )}
    </span>
  );
}
