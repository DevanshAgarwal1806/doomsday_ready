import type { Metadata } from "next";
import { Suspense } from "react";
import { Checklist } from "@/components/watch/Checklist";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = {
  alternates: { canonical: "/watch" },
  title: "Watch lists",
  description: "Four watch lists for Avengers: Doomsday, from Disney+'s official 15 to every title. Tick them off as you go.",
};

export default function WatchPage() {
  return (
    <>
      <PageHead
        kicker="GET DOOMSDAY-READY"
        title="Watch lists"
        lead="Start with Marvel's official fifteen, or go deeper. Each list contains the one before it, so ticking a title counts everywhere."
      />
      <Suspense fallback={<div className="mx-auto h-[60vh] max-w-[1320px]" />}>
        <Checklist />
      </Suspense>
    </>
  );
}
