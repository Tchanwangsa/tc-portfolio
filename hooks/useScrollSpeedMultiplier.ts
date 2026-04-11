"use client";

import { useEffect, useRef } from "react";

interface ScrollSpeedOptions {
  /** Amount to increase per scroll event (default: 0.5) */
  increment?: number;
  /** Maximum speed multiplier (default: 5) */
  max?: number;
}

/**
 * Tracks scroll/touch events and exposes an accelerating speed multiplier.
 * Each scroll tick bumps the multiplier up to a capped max — useful for
 * making time-based animations respond to user impatience.
 */
export function useScrollSpeedMultiplier(
  active: boolean,
  { increment = 0.5, max = 5 }: ScrollSpeedOptions = {},
) {
  const speedRef = useRef(1);

  useEffect(() => {
    if (!active) return;

    speedRef.current = 1;

    const bump = () => {
      speedRef.current = Math.min(speedRef.current + increment, max);
    };

    window.addEventListener("wheel", bump, { passive: true });
    window.addEventListener("touchmove", bump, { passive: true });

    return () => {
      window.removeEventListener("wheel", bump);
      window.removeEventListener("touchmove", bump);
    };
  }, [active, increment, max]);

  return speedRef;
}
