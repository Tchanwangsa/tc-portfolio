"use client";

import { useCallback, useState } from "react";
import { Section } from "@/app/page";
import { Navigation } from "./Navigation";
import { HeroContent } from "./hero/HeroContent";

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
