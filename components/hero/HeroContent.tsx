import { WeeklyStats } from "../WeeklyStats";
import { HeroText } from "../HeroText";
import { HeroVideo } from "../hero/HeroVideo";
import { useVideoTransition } from "@/hooks/useVideoTransition";
import { useRef } from "react";

export function HeroContent({
  introComplete,
  handleIntroComplete,
}: {
  introComplete: boolean;
  handleIntroComplete: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const { videoRef, landingRef } = useVideoTransition(introComplete, {
    trigger: heroRef,
  });

  return (
    <>
      <main
        ref={heroRef}
        className="flex flex-col h-screen w-full gap-8 px-4 max-w-7xl mx-auto font-display"
      >
        {/* Weekly Stats */}
        <div className="relative flex w-full py-4 uppercase">
          <WeeklyStats startAnimation={introComplete} />
        </div>

        {/* Video Section */}
        <HeroVideo ref={videoRef} onIntroComplete={handleIntroComplete} />

        {/* Hero Text */}
        <HeroText startAnimation={introComplete} />
      </main>

      {/* Video landing area */}
      <div className="w-full px-4 max-w-7xl mx-auto py-4">
        <div ref={landingRef} className="aspect-2/1 w-full rounded-2xl" />
      </div>
    </>
  );
}
