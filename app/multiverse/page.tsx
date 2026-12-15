import type { Metadata } from "next";
import { MultiverseMap } from "@/components/multiverse/Map";
import { PageHead } from "@/components/PageHead";
import { SourceLine } from "@/components/Stamp";

export const metadata: Metadata = {
  title: "Multiverse",
  description: "The universes of the Marvel films: Earth-616, 828, 838, 10005, the X-Men and Spider-Man film universes, and the TVA. Only designations named on screen.",
};

export default function MultiversePage() {
  return (
    <>
      <PageHead
        kicker="THE KNOWN MULTIVERSE"
        title="Multiverse"
        lead="Every universe the films have shown us. Numbers appear only where a film or series says them on screen; the rest are labelled by their films. Tap any universe on the map to read its story."
      />
      <MultiverseMap>
        <section className="p-7 md:p-9" aria-labelledby="inc-h">
          <div className="flex flex-col gap-5">
            <h2 id="inc-h" className="display text-4xl md:text-5xl">What&apos;s an incursion?</h2>
            <div className="flex flex-col gap-4 text-[16px] leading-relaxed text-ink/85">
              <p>In <em>Doctor Strange in the Multiverse of Madness</em>, Strange visits a dead universe destroyed by an incursion: a collision between two universes. In the mid-credits scene, Clea tells him he has caused one.</p>
              <p>In <em>Avengers: Endgame Encore</em>, the TVA watches two Earths draw close and open fire on each other, and O.B. says “the multiverse is collapsing.”</p>
              <p>Marvel&apos;s official synopsis for <em>Avengers: Doomsday</em> says heroes from three universes “will be set on a deadly collision course.” It does not say which three.</p>
              <div className="flex flex-wrap gap-4">
                <SourceLine kind="onscreen" refText="Multiverse of Madness (2022); Endgame Encore (2026)" />
                <SourceLine kind="official" refText="Disney — Avengers: Doomsday" url="https://movies.disney.com/avengers-doomsday" />
              </div>
            </div>
          </div>
        </section>
      </MultiverseMap>
    </>
  );
}
