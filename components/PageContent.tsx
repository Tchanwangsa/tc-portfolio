"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { Section } from "@/lib/sections";
import { HeroContent } from "./hero/HeroContent";
import { consumeReturnToLanding, markIntroSeen } from "@/lib/navState";

export function PageContent({ sections }: { sections: Section[] }) {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  // Returning from a subpage — skip the intro and restore the settled
  // landing (scrolled to the full-screen video) so home slides back down
  // in its settled state. Layout effect so the seen flag is set before the
  // hero's intro effect checks it.
  useLayoutEffect(() => {
    if (consumeReturnToLanding()) {
      markIntroSeen();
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
