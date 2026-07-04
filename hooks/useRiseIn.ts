"use client";

import { stagger, useAnimate } from "framer-motion";
import { useEffect } from "react";

/**
 * Staggered rise-in entrance: every `.rise-item` inside the returned scope
 * slides up from translateY(100%). Elements must start with that transform
 * inline (SSR-safe hidden state) and sit inside an overflow-hidden parent.
 */
export function useRiseIn({
  enabled = true,
  duration = 0.5,
  step = 0.1,
  startDelay = 0,
}: {
  enabled?: boolean;
  duration?: number;
  /** Delay between successive items. */
  step?: number;
  /** Delay before the first item. */
  startDelay?: number;
} = {}) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!enabled) return;
    animate(
      ".rise-item",
      { y: ["100%", "0%"] },
      {
        duration,
        ease: [0.16, 1, 0.3, 1],
        delay: stagger(step, { startDelay }),
      },
    );
  }, [animate, enabled, duration, step, startDelay]);

  return scope;
}
