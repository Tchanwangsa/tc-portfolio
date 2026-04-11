"use client";

import { useCallback, useState } from "react";
import { Section } from "@/app/page";
import { Navigation } from "./Navigation";
import { HeroContent } from "./hero/HeroContent";
import { AboutContent } from "./about/AboutContent";

export function PageContent({ sections }: { sections: Section[] }) {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  return (
    <>
      {/* Fixed Navigation — top right */}
      <div className="fixed top-6 right-6 z-50 uppercase">
        <Navigation sections={sections} startAnimation={introComplete} />
      </div>

      {/* Hero Content */}
      <HeroContent
        introComplete={introComplete}
        handleIntroComplete={handleIntroComplete}
      />

      <AboutContent />
    </>
  );
}
