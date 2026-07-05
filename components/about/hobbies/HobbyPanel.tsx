"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Hobby } from "./hobbiesData";
import { HobbyDetail } from "./HobbyDetail";
import { HobbySpine } from "./HobbySpine";

/** Matches --sheet-ease in globals.css. */
const EASE = [0.76, 0, 0.24, 1] as const;

export type PanelState = "hidden" | "expanded" | "folded";

interface HobbyPanelProps {
  hobby: Hobby;
  state: PanelState;
  /** Target width in px — computed by the showcase's single layout pass. */
  width: number;
  /** Hover/focus/click requesting this panel to expand. */
  onActivate: () => void;
}

/**
 * One video panel of the hobbies showcase. Renders exactly the state it is
 * given — choreography and sizing decisions live in the parent. Panels never
 * mount/unmount or reorder; they tween an explicit px width (plus a y drop
 * for the off-screen "hidden" state), which keeps the row stable and the
 * fold animation free of flex re-distribution jitter.
 */
export function HobbyPanel({ hobby, state, width, onActivate }: HobbyPanelProps) {
  const expanded = state === "expanded";
  const hidden = state === "hidden";
  const videoRef = useRef<HTMLVideoElement>(null);

  // Panels autoplay from mount, so a video that enters late has been looping
  // in the background. Restart it from 0s the moment it leaves the hidden
  // (pre-entry) state, so every panel begins fresh as it flows in.
  useEffect(() => {
    if (hidden) return;
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }, [hidden]);

  return (
    <motion.div
      initial={{ width: 0, y: "-105vh" }}
      animate={{ width, y: hidden ? "-105vh" : "0vh" }}
      transition={{ duration: 0.7, ease: EASE }}
      // Widths are tweened independently, so a fast hover swap can leave the
      // row's tweens momentarily summing under/over the container width.
      // Letting visible panels flex-grow/shrink absorbs that transient error
      // (zero at rest), so the background never peeks through on the right.
      style={{
        flexGrow: hidden ? 0 : 1,
        flexShrink: hidden ? 0 : 1,
      }}
      className="relative h-full cursor-pointer overflow-hidden"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
      role="button"
      aria-expanded={expanded}
      aria-label={hobby.label}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={hobby.videoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      {/* Scrim — keeps white text legible over any video frame */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/15" />
      <HobbyDetail hobby={hobby} visible={expanded} />
      <HobbySpine label={hobby.label} visible={state === "folded"} />
    </motion.div>
  );
}
