"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { Section } from "@/app/page";
import { HeroContent } from "./hero/HeroContent";

export function PageContent({ sections }: { sections: Section[] }) {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  // Returning from a subpage — restore the settled landing (scrolled to the
  // full-screen video) so home slides back down in its settled state.
  useLayoutEffect(() => {
    if (sessionStorage.getItem("return-to-landing")) {
      sessionStorage.removeItem("return-to-landing");
      window.scrollTo(0, document.documentElement.scrollHeight);
    }
  }, []);

  return (
    <HeroContent
      sections={sections}
      introComplete={introComplete}
      handleIntroComplete={handleIntroComplete}
    />
  );
}
