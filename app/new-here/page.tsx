import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Primer } from "@/components/primer/Primer";

export const metadata: Metadata = {
  alternates: { canonical: "/new-here" },
  title: "New to Marvel? The story so far",
  description: "Never seen a Marvel film? The whole story before Avengers: Doomsday in 12 short chapters, from Iron Man to Doctor Doom. On-screen events only.",
};

export default function NewHerePage() {
  return (
    <>
      <PageHead
        kicker="NEW HERE? START WITH THIS"
        title="The story so far"
        lead="Never seen a Marvel film, or lost track somewhere along the way? This is everything that leads into Avengers: Doomsday, in twelve short chapters and about ten minutes. Only what the films and series show."
      >
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e9b44c]/40 bg-[#e9b44c]/10 px-4 py-2 text-[14px] text-[#f1cf85]">
          <span aria-hidden="true">⚠</span> Spoils everything up to Doomsday. That&apos;s the point of this page, so the spoiler shield is off here.
        </p>
      </PageHead>
      <Primer />
    </>
  );
}
