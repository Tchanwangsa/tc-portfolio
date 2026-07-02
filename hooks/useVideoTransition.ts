"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface VideoTransitionOptions {
  /** Element whose bottom edge drives the scroll trigger */
  trigger: React.RefObject<HTMLElement | null>;
  /** ScrollTrigger end position (default: "bottom 20%") */
  end?: string;
}

/**
 * Scales and translates a source element to perfectly overlay a target
 * landing element as the user scrolls. Both elements must maintain the
 * same aspect ratio for a seamless transition.
 *
 * Returns refs to attach to the video and landing elements.
 */
export function useVideoTransition(
  active: boolean,
  { trigger, end = "bottom 20%" }: VideoTransitionOptions,
) {
  const videoRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const videoEl = videoRef.current;
    const landingEl = landingRef.current;
    const triggerEl = trigger.current;
    if (!videoEl || !landingEl || !triggerEl) return;

    let tween: gsap.core.Tween;

    const build = () => {
      // Kill previous tween if rebuilding after resize
      if (tween) {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(videoEl, { scale: 1, y: 0 });
      }

      const videoRect = videoEl.getBoundingClientRect();
      const landingRect = landingEl.getBoundingClientRect();

      const scaleTarget = landingRect.width / videoRect.width;
      const deltaY =
        landingRect.top +
        landingRect.height / 2 -
        (videoRect.top + videoRect.height / 2);

      tween = gsap.to(videoEl, {
        scale: scaleTarget,
        y: deltaY,
        force3D: true,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "bottom bottom",
          end,
          scrub: 0.4,
        },
      });
    };

    build();

    const onResize = () => {
      // Debounce rebuild to avoid thrashing during drag-resize
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 150);
    };

    let resizeTimer: number;
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [active, trigger, end]);

  return { videoRef, landingRef };
}
