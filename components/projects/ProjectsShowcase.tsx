"use client";

import { useReducedMotion } from "framer-motion";
import { PROJECT_SECTIONS } from "./projectsData";
import { ProjectSection } from "./ProjectSection";
import { ProjectGallery } from "./ProjectGallery";

/**
 * Projects showcase — composition root. Stacks one flip-up scene per
 * section from the data file, then a full-viewport breather, then the
 * scroll-locked project gallery (which owns the closing scroll-to-top
 * button). Reduced motion collapses every scene to its settled state.
 */
export function ProjectsShowcase() {
  const reducedMotion = useReducedMotion();

  return (
    <div>
      {PROJECT_SECTIONS.map((section, i) => (
        <ProjectSection
          key={section.id}
          section={section}
          isFirst={i === 0}
          reducedMotion={reducedMotion ?? false}
        />
      ))}
      <ProjectGallery reducedMotion={reducedMotion ?? false} />
    </div>
  );
}
