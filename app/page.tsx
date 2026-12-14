import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { StartHere, DoomLatest, TheFacts } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <StartHere />
      <Story />
      <DoomLatest />
      <TheFacts />
    </>
  );
}
