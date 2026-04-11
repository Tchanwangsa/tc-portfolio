"use client";

import { useEffect, useRef } from "react";

interface ScrollSpeedOptions {
  /** Speed boost per scroll event (default: 0.6) */
  boost?: number;
  /** Maximum speed multiplier (default: 5) */
  max?: number;
  /** Rate at which speed decays back to 1x per frame (default: 0.04) */
  decay?: number;
}

/**
 * Tracks active scrolling and exposes a speed multiplier that spikes
 * while the user scrolls and decays back to 1x when they stop.
 * Creates a parallax-style "push to go faster" feel.
 */
export function useScrollSpeedMultiplier(
  active: boolean,
  { boost = 0.6, max = 5, decay = 0.2 }: ScrollSpeedOptions = {},
) {
  const speedRef = useRef(1);

  useEffect(() => {
    if (!active) return;

    speedRef.current = 1;
    let rafId: number;

    const bump = () => {
      speedRef.current = Math.min(speedRef.current + boost, max);
    };

    // Continuously decay speed back towards 1
    const tick = () => {
      if (speedRef.current > 1) {
        speedRef.current = Math.max(1, speedRef.current - decay);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("wheel", bump, { passive: true });
    window.addEventListener("touchmove", bump, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", bump);
      window.removeEventListener("touchmove", bump);
    };
  }, [active, boost, max, decay]);

  return speedRef;
}
