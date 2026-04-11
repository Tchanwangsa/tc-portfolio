import { Navigation } from "@/components/Navigation";
import { WeeklyStats } from "@/components/WeeklyStats";
import { HeroText } from "@/components/HeroText";

export interface Section {
  title: string;
  ref?: React.RefObject<HTMLDivElement>; // Ref (for scrolling, later)
}

const SECTIONS: Section[] = [
  {
    title: "ABOUT",
  },
  {
    title: "WORK",
  },
  {
    title: "VALUES",
  },
];

export default function Home() {
  return (
    <>
      {/* Fixed Navigation — top right */}
      <div className="fixed top-6 right-6 z-50 uppercase">
        <Navigation sections={SECTIONS} />
      </div>

      <main className="flex flex-col h-screen w-full gap-8 px-4 max-w-7xl mx-auto">
        {/* Weekly Stats — static height */}
        <div className="flex w-full py-4 uppercase">
          <WeeklyStats />
        </div>

        {/* Video Section — flex-1 wrapper owns available height; inner div locks 2:1 */}
        <div className="flex-1 min-h-0 flex items-center justify-center w-full">
          <div className="relative w-full max-w-4xl aspect-2/1 max-h-full rounded-2xl overflow-hidden">
            {/* PLACEHOLDER */}
            <div className="w-full h-full bg-amber-300" />
          </div>
        </div>

        {/* Text Content — static height, sequenced load animation */}
        <HeroText />
      </main>
    </>
  );
}
