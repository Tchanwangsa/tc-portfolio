"use client";

import { useCallback, useRef, useState } from "react";
import { Section } from "@/app/page";
import { useVideoTransition } from "@/hooks/useVideoTransition";
import { Navigation } from "./Navigation";
import { WeeklyStats } from "./WeeklyStats";
import { HeroText } from "./HeroText";
import { HeroVideo } from "./hero/HeroVideo";

export function PageContent({ sections }: { sections: Section[] }) {
  const heroRef = useRef<HTMLElement>(null);
  const [introComplete, setIntroComplete] = useState(false);

  const { videoRef, landingRef } = useVideoTransition(introComplete, {
    trigger: heroRef,
  });

  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  return (
    <>
      {/* Fixed Navigation — top right */}
      <div className="fixed top-6 right-6 z-50 uppercase">
        <Navigation sections={sections} startAnimation={introComplete} />
      </div>

      <main
        ref={heroRef}
        className="flex flex-col h-screen w-full gap-8 px-4 max-w-7xl mx-auto"
      >
        {/* Weekly Stats */}
        <div className="flex w-full py-4 uppercase">
          <WeeklyStats startAnimation={introComplete} />
        </div>

        {/* Video Section */}
        <HeroVideo ref={videoRef} onIntroComplete={handleIntroComplete} />

        {/* Hero Text */}
        <HeroText startAnimation={introComplete} />
      </main>

      {/* Video landing area */}
      <div className="w-full px-4 max-w-7xl mx-auto py-8">
        <div ref={landingRef} className="aspect-2/1 w-full rounded-2xl" />
      </div>

      {/* About Section */}
      <section className="w-full px-4 max-w-7xl mx-auto py-16">
        <h2 className="text-4xl font-bold uppercase">ABOUT</h2>
        <p className="mt-4 text-lg text-muted">
          Placeholder for the about section.
        </p>
      </section>
    </>
  );
}
