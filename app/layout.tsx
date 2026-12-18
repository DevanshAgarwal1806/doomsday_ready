import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Archivo, Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const display = Big_Shoulders({ subsets: ["latin"], variable: "--ff-display", display: "swap" });
const sans = Archivo({ subsets: ["latin"], variable: "--ff-sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--ff-serif", display: "swap", style: ["normal", "italic"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--ff-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: { default: "Doomsday Dossier — an unofficial guide to Avengers: Doomsday", template: "%s · Doomsday Dossier" },
  description:
    "Avengers: Doomsday is out now. Catch up on every Marvel film and series, tick off watch lists, follow Doom's trail, then read the ending, deaths and post-credits scenes explained. Spoilers stay covered until you ask.",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  verification: { google: "JFFvX6ColcDgLfxPXZSwyGV4kyIH-IH4m58vZSDWJLw" },
  keywords: ["Avengers: Doomsday", "Avengers: Doomsday post-credits scene", "Avengers: Doomsday ending explained", "Doctor Doom", "MCU watch order", "Marvel multiverse", "post-credit scenes", "Earth-616", "Earth-828"],
};

export const viewport: Viewport = { themeColor: "#050b08" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain">
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-doom focus:px-4 focus:py-2 focus:text-black">
            Skip to content
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
