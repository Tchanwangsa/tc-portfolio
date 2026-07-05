"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { ProjectSectionData } from "./projectsData";
import { FLIP_SPRING } from "./fanLayout";
import { ProjectCard } from "./ProjectCard";

interface ProjectSectionProps {
  section: ProjectSectionData;
  /** First section owns the initial viewport, so it lays out and times its
   * flip differently from the ones that scroll in later. */
  isFirst: boolean;
  reducedMotion: boolean;
}

/**
 * One scene of the projects showcase: a centred display title with the
 * card row flowing in below it. Nothing is pinned — the page scrolls
 * normally while the row's viewport position drives the flip-up. The raw
 * progress is smoothed through a spring so cards ease toward the scroll
 * position, and the whole row rides a slow parallax drift against the
 * static title, which reads as the cards floating above the text.
 *
 * The first section fills the viewport with its title and rests its card
 * tops on the fold (hence the pull-up margin and the 78% progress start —
 * exactly the row's resting offset, so the flip begins on the first
 * scrolled pixel). Later sections keep a short title block so each scene
 * is already arriving as the previous row lands.
 */
export function ProjectSection({
  section,
  isFirst,
  reducedMotion,
}: ProjectSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // Short flip window — cards are fully upright after ~20vh of travel,
  // well before the row crosses the text above it.
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: isFirst
      ? ["start 78%", "start 58%"]
      : ["start 95%", "start 72%"],
  });
  const flipProgress = useSpring(scrollYProgress, FLIP_SPRING);

  // Two-layer parallax over the section's pass through the viewport: the
  // title lags the page (drifts down = far layer) while the card row
  // outruns it (drifts up = near layer). The velocity gap between the two
  // is the depth cue — cards read as floating in front of the text. Both
  // tracks cross zero around 0.4 progress, which is where the first
  // section sits on load, so the resting layout isn't displaced.
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(sectionProgress, [0, 1], ["8vh", "-11vh"]);
  const titleY = useTransform(sectionProgress, [0, 1], ["-4vh", "6vh"]);

  return (
    <section ref={sectionRef} className="relative">
      <motion.div
        style={reducedMotion ? undefined : { y: titleY }}
        className={`relative z-0 flex flex-col items-center justify-center px-4 text-center ${
          isFirst ? "h-dvh" : "h-[55vh]"
        }`}
      >
        <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
          {section.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-md font-mono text-sm text-muted md:text-base">
          {section.subtitle}
        </p>
      </motion.div>

      <motion.div
        ref={rowRef}
        style={{
          perspective: "1200px",
          ...(reducedMotion ? {} : { y: parallaxY }),
        }}
        className={`relative z-10 flex justify-center gap-[2vw] px-[2vw] pb-[8vh] ${
          isFirst ? "-mt-[22vh]" : ""
        }`}
      >
        {section.cards.map((card, i) => (
          <ProjectCard
            key={card.id}
            card={card}
            index={i}
            count={section.cards.length}
            progress={reducedMotion ? scrollYProgress : flipProgress}
            reducedMotion={reducedMotion}
          />
        ))}
      </motion.div>
    </section>
  );
}
