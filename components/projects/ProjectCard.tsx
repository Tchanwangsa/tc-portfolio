"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import type { ProjectCardData } from "./projectsData";
import { computeFlipPose, flipScrollRange, cardWidth } from "./fanLayout";

interface ProjectCardProps {
  card: ProjectCardData;
  index: number;
  count: number;
  /** The owning row's smoothed 0→1 scroll progress. */
  progress: MotionValue<number>;
  /** Render the flat pose statically instead of scroll-driving it. */
  reducedMotion: boolean;
}

/**
 * One card of a projects row. Derives its own pose from the row's scroll
 * progress: starts tipped away from the viewer on its bottom edge, rides
 * its slice of the scroll upright — outer cards first, middle last.
 * Panel cards render the blank placeholder chrome; icon cards render just
 * their icon (with its own drop shadow) in the same slot so the row
 * rhythm stays intact.
 */
export function ProjectCard({
  card,
  index,
  count,
  progress,
  reducedMotion,
}: ProjectCardProps) {
  const pose = computeFlipPose(index, count);
  const range = flipScrollRange(index, count);

  const rotateX = useTransform(progress, range, [pose.rotateX, 0]);
  const rotateZ = useTransform(progress, range, [pose.rotateZ, 0]);
  const y = useTransform(progress, range, [pose.y, 0]);

  const isIcon = "icon" in card;
  const Icon = isIcon ? card.icon : null;

  return (
    <motion.div
      style={{
        width: cardWidth(count),
        ...(reducedMotion
          ? {}
          : { rotateX, rotateZ, y, transformOrigin: "50% 100%" }),
      }}
      className={`flex aspect-[4/3] shrink-0 items-center justify-center ${
        isIcon
          ? ""
          : "rounded-lg border border-white/15 bg-white/10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)]"
      }`}
      aria-label={card.title}
    >
      {Icon && (
        <Icon
          className="h-1/3 w-1/3 text-white/80 drop-shadow-[0_25px_20px_rgba(0,0,0,0.55)]"
          strokeWidth={1.25}
        />
      )}
    </motion.div>
  );
}
