"use client";

import { forwardRef, useRef } from "react";
import { useHeroIntro } from "@/hooks/useHeroIntro";
import { useCardTilt } from "@/hooks/useCardTilt";
import { useVideoPlaybackSync } from "@/hooks/useVideoPlaybackSync";
import { Section } from "@/lib/sections";
import { IntroText } from "./IntroText";
import { LandingOverlay } from "./LandingOverlay";

interface HeroVideoProps {
  onIntroComplete: () => void;
  /** Cursor 3D tilt active. Disabled once scrolled to full-screen landing. */
  tiltEnabled?: boolean;
  /** Scroll transition finished — video fills screen. Blurs the video and
   *  reveals the landing overlay (logo + nav buttons). */
  settled?: boolean;
  /** Sections rendered as landing overlay buttons */
  sections?: Section[];
}

/**
 * Hero video card: intro reveal sequence, cursor tilt, scroll-speed-synced
 * playback, and the settled landing overlay. The individual behaviours live
 * in useHeroIntro / useCardTilt / useVideoPlaybackSync; this component only
 * composes them onto the markup.
 *
 * Accepts a forwarded ref for the outer `.video-outer` div (used by the GSAP
 * scroll transition).
 */
export const HeroVideo = forwardRef<HTMLDivElement, HeroVideoProps>(
  function HeroVideo(
    { onIntroComplete, tiltEnabled = true, settled = false, sections = [] },
    ref,
  ) {
    const { scope, introComplete, speedRef } = useHeroIntro(onIntroComplete);

    const videoElRef = useRef<HTMLVideoElement>(null);
    useVideoPlaybackSync(videoElRef, speedRef, !introComplete);

    const cardRef = useRef<HTMLDivElement>(null);
    useCardTilt(cardRef, introComplete && tiltEnabled);

    return (
      <div
        ref={scope}
        className="flex-1 min-h-0 flex items-center justify-center w-full [container-type:size] relative z-20"
        style={{ perspective: "1200px" }}
      >
        <div
          ref={ref}
          className="video-outer relative shrink-0 grow-0 aspect-2/1 w-[min(100%,calc(100cqh*2))]"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          <div
            ref={cardRef}
            className="card-tilt relative w-full h-full rounded-2xl"
            style={{
              transformStyle: "preserve-3d",
              transition: "transform 0.15s ease-out, box-shadow 0.15s ease-out",
              boxShadow: "0px 8px 30px rgba(0,0,0,0.08)",
              willChange: "transform",
            }}
          >
            {/* Front face */}
            <div
              className="relative w-full h-full rounded-2xl"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div
                className="video-bg absolute inset-0 rounded-2xl"
                style={{ backgroundColor: "#fcd34d" }}
              />

              {/* Hero video (2:1) — autoplay, muted, infinite loop */}
              <video
                ref={videoElRef}
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                style={{
                  filter: settled ? "blur(14px)" : "none",
                  transform: settled ? "scale(1.06)" : "none",
                  transition: "filter 0.7s ease, transform 0.7s ease",
                }}
                src="/intro_vid.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />

              {/* Scrim — keeps white text legible over any video frame */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/55 via-black/20 to-black/10 pointer-events-none" />

              <IntroText />

              <LandingOverlay sections={sections} visible={settled} />
            </div>

            {/* Back face */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                backgroundColor: "var(--foreground)",
              }}
            />
          </div>
        </div>
      </div>
    );
  },
);
