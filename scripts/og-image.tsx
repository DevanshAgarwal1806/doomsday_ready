/**
 * Source of app/opengraph-image.png (the share-preview card). To redraw it: move this file back to
 * app/opengraph-image.tsx, run `npm run build`, copy out/opengraph-image to app/opengraph-image.png,
 * then move this file back here. It lives here so the build never depends on fetching fonts or images.
 */
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Doomsday Dossier: an unofficial guide to Avengers: Doomsday";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DOOM_ART = "https://image.tmdb.org/t/p/w780/5lqTP2YmjHA7O7TxDrkxo3eUKxo.jpg";

/** The site's display font, fetched at build time; falls back to the default font if offline. */
async function googleFont(family: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&display=swap`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** The share-preview card shown when a link to the site is pasted into WhatsApp, X, Discord, LinkedIn… */
export default async function Image() {
  const [font, body] = await Promise.all([googleFont("Big+Shoulders:wght@800"), googleFont("Archivo:wght@500")]);
  const display = font ? "Big Shoulders" : "sans-serif";
  const sans = body ? "Archivo" : "sans-serif";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#050b08", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={DOOM_ART} width={560} height={840} style={{ position: "absolute", right: -20, top: -90, objectFit: "cover", opacity: 0.9 }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 640, width: 320, display: "flex", backgroundImage: "linear-gradient(90deg, #050b08 18%, rgba(5,11,8,0))" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 160, display: "flex", backgroundImage: "linear-gradient(0deg, #050b08, rgba(5,11,8,0))" }} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 8, background: "#4fbf7e", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", position: "relative", width: 700 }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#7ff0aa", fontFamily: "monospace" }}>AN UNOFFICIAL GUIDE TO</div>
          <div style={{ fontSize: 132, lineHeight: 0.9, color: "#eef3ef", fontFamily: display, marginTop: 14 }}>DOOMSDAY</div>
          <div style={{ fontSize: 64, lineHeight: 1, color: "#7ff0aa", fontFamily: display, marginTop: 6 }}>Dossier</div>
          <div style={{ fontSize: 25, lineHeight: 1.45, color: "#a9b8af", marginTop: 26, maxWidth: 560, fontFamily: sans }}>
            Every Marvel film and series, watch lists, the multiverse, Doom’s trail and post-credit scenes. Official facts only.
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 22, color: "#050b08", background: "#4fbf7e", padding: "10px 22px", borderRadius: 999, alignSelf: "flex-start", fontFamily: sans }}>
            In theaters December 18, 2026
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(font ? [{ name: "Big Shoulders", data: font, weight: 800 as const }] : []),
        ...(body ? [{ name: "Archivo", data: body, weight: 500 as const }] : []),
      ],
    },
  );
}
