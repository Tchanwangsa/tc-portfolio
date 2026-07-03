"use client";

import { useEffect } from "react";

const RESTING_SHADOW = "0px 8px 30px rgba(0,0,0,0.08)";

/**
 * 3D tilt that tracks the cursor globally: the card rotates toward the
 * pointer with a matching directional shadow. When disabled the card resets
 * flat (e.g. once the scroll morph reaches full screen).
 */
export function useCardTilt(
  cardRef: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  maxTilt = 25,
) {
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (!enabled) {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
      card.style.boxShadow = RESTING_SHADOW;
      return;
    }

    const clamp = (v: number, min: number, max: number) =>
      Math.min(Math.max(v, min), max);

    const onMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // Normalised offset: how far the cursor is from the card centre,
      // scaled by the card dimensions so ±0.5 at card edges. Clamped so a
      // distant cursor doesn't over-rotate.
      const nx = clamp((e.clientX - cx) / rect.width, -1, 1);
      const ny = clamp((e.clientY - cy) / rect.height, -1, 1);

      const ry = nx * maxTilt;
      const rx = -ny * maxTilt;

      const shadowX = ry * 1.5;
      const shadowY = -rx * 1.5;
      const shadowBlur = 20 + Math.abs(nx * 30) + Math.abs(ny * 30);

      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      card.style.boxShadow = `${shadowX}px ${shadowY}px ${shadowBlur}px rgba(0,0,0,0.18)`;
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [cardRef, enabled, maxTilt]);
}
