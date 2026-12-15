import plotsRaw from "@/data/wiki-plots.json";
import charsRaw from "@/data/wiki-characters.json";
import type { Episode, WikiSource } from "@/components/LongRead";

type WikiPlot = { sources: (WikiSource & { revid: number })[]; plot?: string[]; episodes?: Episode[] };
type WikiChar = { source: WikiSource & { revid: number }; sections: { heading: string; paragraphs: string[] }[] };

const plots = plotsRaw as unknown as Record<string, WikiPlot>;
const chars = charsRaw as unknown as Record<string, WikiChar>;

/** Detailed plot or episode guide for a title (server components only: keeps it out of client bundles). */
export const wikiPlot = (slug: string): WikiPlot | undefined => plots[slug];
export const wikiCharacter = (slug: string): WikiChar | undefined => chars[slug];
