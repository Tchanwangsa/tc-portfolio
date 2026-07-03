import { WeeklyStats } from "../WeeklyStats";
import { HeroText } from "../HeroText";
import { HeroVideo } from "../hero/HeroVideo";
import { Navigation } from "../Navigation";
import { Section } from "@/app/page";
import { useVideoTransition } from "@/hooks/useVideoTransition";
import { useCallback, useRef, useState } from "react";

export function HeroContent({
  sections,
  introComplete,
  handleIntroComplete,
}: {
  sections: Section[];
  introComplete: boolean;
  handleIntroComplete: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const [settled, setSettled] = useState(false);
  const onSettledChange = useCallback((s: boolean) => setSettled(s), []);
  const { videoRef, landingRef } = useVideoTransition(introComplete, {
    trigger: heroRef,
    onSettledChange,
  });

  return (
    <>
      <main
        ref={heroRef}
        className="flex flex-col h-screen w-full gap-8 px-4 max-w-7xl mx-auto font-display"
      >
        {/* Weekly Stats + Navigation — same row */}
        <div className="relative flex w-full items-start justify-between py-4 uppercase">
          <WeeklyStats startAnimation={introComplete} />
          <Navigation sections={sections} startAnimation={introComplete} />
        </div>

        {/* Video Section */}
        <HeroVideo
          ref={videoRef}
          onIntroComplete={handleIntroComplete}
          tiltEnabled={!settled}
          settled={settled}
          sections={sections}
        />

        {/* Hero Text */}
        <HeroText startAnimation={introComplete} />
      </main>

      {/* Video landing area — full viewport (page 2) */}
      <div className="w-full h-screen">
        <div ref={landingRef} className="w-full h-full" />
      </div>
    </>
  );
}
