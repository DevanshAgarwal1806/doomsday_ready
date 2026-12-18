import type { Metadata } from "next";
import { Library } from "@/components/library/Library";
import { PageHead } from "@/components/PageHead";
import { titles } from "@/data/titles";

export const metadata: Metadata = {
  alternates: { canonical: "/library" },
  title: "Library",
  description: "Every Marvel Studios film and series, the X-Men films, the Raimi and Webb Spider-Man films and the Netflix Defenders, with plots and characters.",
};

export default function LibraryPage() {
  return (
    <>
      <PageHead
        kicker="THE ARCHIVE"
        title="Library"
        lead={`All ${titles.length} films, series and specials, from X-Men (2000) to Avengers: Doomsday. Open any title for its plot, characters and post-credit scenes.`}
      />
      <Library />
    </>
  );
}
