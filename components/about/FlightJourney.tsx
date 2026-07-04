"use client";

import { MILESTONES } from "./flight/flightData";
import { useFlightJourney } from "./flight/useFlightJourney";
import { SubpageHeader } from "@/components/SubpageHeader";
import { FlightCanvas } from "./flight/FlightCanvas";
import { IntroCard } from "./flight/IntroCard";
import { MilestoneCards } from "./flight/MilestoneCards";
import { OutroCard } from "./flight/OutroCard";
import { ScrollTopButton } from "./flight/ScrollTopButton";

/**
 * Scroll-driven flight journey — foreground-dark canvas, dotted white flight
 * path that scrolls with the page. A cutout-style plane flies the path as you
 * scroll; crossing each node reveals its city label + story. Composition only:
 * animation state lives in useFlightJourney, each visual piece in its own file.
 */
export function FlightJourney() {
  const { sectionRef, pathRef, planeRef, points, active, atEnd } =
    useFlightJourney();

  return (
    <section ref={sectionRef} className="relative w-full bg-foreground">
      <SubpageHeader backHref="/about" backLabel="Back to about" />
      <FlightCanvas
        pathRef={pathRef}
        planeRef={planeRef}
        points={points}
        active={active}
      />
      <IntroCard />
      <MilestoneCards active={active} />
      <OutroCard revealed={active >= MILESTONES.length} />
      <ScrollTopButton revealed={atEnd} />
    </section>
  );
}
