import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { PostCreditsList } from "@/components/postcredits/PostCreditsList";

export const metadata: Metadata = {
  alternates: { canonical: "/post-credits" },
  title: "Post-credit scenes",
  description: "Every mid- and post-credits scene across the Marvel films, and where each one is paid off on screen.",
};

export default function PostCreditsPage() {
  return (
    <>
      <PageHead
        kicker="STAY IN YOUR SEAT"
        title="Post-credits"
        lead="Every mid- and post-credits scene, described as shown. A scene is marked “paid off” only when a later title shows the payoff on screen. Scenes from titles you haven't ticked stay blurred."
      />
      <PostCreditsList />
    </>
  );
}
