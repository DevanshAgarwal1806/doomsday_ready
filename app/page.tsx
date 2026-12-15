import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { StartHere, NewHere, Explore, DoomLatest, TheFacts } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <StartHere />
      <NewHere />
      <Story />
      <Explore />
      <DoomLatest />
      <TheFacts />
    </>
  );
}
