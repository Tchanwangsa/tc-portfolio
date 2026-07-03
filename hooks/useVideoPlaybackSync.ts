"use client";

import { useEffect } from "react";

/**
 * While active, matches the video's playbackRate to the scroll-speed
 * multiplier each frame so the video finishes in step with the sped-up intro
 * animations. Resets to 1x when deactivated.
 */
export function useVideoPlaybackSync(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  speedRef: React.RefObject<number>,
  active: boolean,
) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!active) {
      video.playbackRate = 1;
      return;
    }

    let raf: number;
    const tick = () => {
      video.playbackRate = Math.min(Math.max(speedRef.current, 1), 5);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [videoRef, speedRef, active]);
}
