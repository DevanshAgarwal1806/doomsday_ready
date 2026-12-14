import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Timeline } from "@/components/timeline/Timeline";

export const metadata: Metadata = {
  title: "Timeline",
  description: "Every Marvel title in story order and release order, lane by lane across the multiverse.",
};

export default function TimelinePage() {
  return (
    <>
      <PageHead
        kicker="WHEN IT ALL HAPPENED"
        title="Timeline"
        lead="Every title, in the order events happen on screen or the order they came out. Each universe gets its own lane, so you can see when the stories cross."
      />
      <Timeline />
      <p className="mx-auto mt-6 max-w-[1440px] px-6 text-[13px] text-muted">
        Story order follows on-screen dates and events. Where titles overlap in time, they are placed by when their main events happen. Universes with their own histories (X-Men, Spider-Man) are ordered within their own lanes.
      </p>
    </>
  );
}
