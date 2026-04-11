"use client";

import { useAnimate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section } from "@/app/page";
import { Navigation } from "./Navigation";
import { WeeklyStats } from "./WeeklyStats";
import { HeroText } from "./HeroText";

gsap.registerPlugin(ScrollTrigger);

const ROTATE_WORDS = [
  "HAPPEN",
  "EYECATCHING",
  "COME ALIVE",
  "WORK",
  "INTERESTING",
  "FUN",
];

export function PageContent({ sections }: { sections: Section[] }) {
  const [scope, animate] = useAnimate();
  const [introComplete, setIntroComplete] = useState(false);
  const [currentWord, setCurrentWord] = useState(ROTATE_WORDS[0]);
  const videoRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);

  // Intro sequence
  useEffect(() => {
    const run = async () => {
      // Video pops out left to right
      await animate(
        ".video-outer",
        { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] },
        { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
      );

      // "I LIKE" pops out
      await animate(
        ".intro-1",
        { y: ["30px", "0px"], opacity: [0, 1] },
        { duration: 0.35, ease: "easeOut" },
      );

      // 1s pause, color change fires during the wait
      animate(".video-bg", { backgroundColor: "#93c5fd" }, { duration: 1.0 });
      await new Promise<void>((r) => setTimeout(r, 1000));

      // "MAKING THINGS" pops out
      await animate(
        ".intro-2",
        { y: ["30px", "0px"], opacity: [0, 1] },
        { duration: 0.35, ease: "easeOut" },
      );

      // 1s pause, color change fires during the wait
      animate(".video-bg", { backgroundColor: "#f9a8d4" }, { duration: 1.0 });
      await new Promise<void>((r) => setTimeout(r, 1000));

      // "HAPPEN" pops out
      await animate(
        ".rotate-word",
        { y: ["20px", "0px"], opacity: [0, 1] },
        { duration: 0.35, ease: "easeOut" },
      );

      // 600ms hold
      await new Promise<void>((r) => setTimeout(r, 600));

      // Reset video bg, keep text visible
      animate(".video-bg", { backgroundColor: "#fcd34d" }, { duration: 0.4 });

      setIntroComplete(true);
    };

    run();
  }, [animate]);

  // Rotating word loop — starts after intro
  useEffect(() => {
    if (!introComplete) return;
    let cancelled = false;
    let index = 0;

    const cycle = async () => {
      while (!cancelled) {
        await new Promise<void>((r) => setTimeout(r, 2000));
        if (cancelled) break;

        index = (index + 1) % ROTATE_WORDS.length;

        // Current word shoots up out of clip
        await animate(
          ".rotate-word",
          { y: "-110%" },
          { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        );
        if (cancelled) break;

        // Swap text
        setCurrentWord(ROTATE_WORDS[index]);

        // New word pops in from below
        await animate(
          ".rotate-word",
          { y: ["110%", "0%"] },
          { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        );
      }
    };

    cycle();
    return () => {
      cancelled = true;
    };
  }, [introComplete, animate]);

  // GSAP scroll-based video scale animation
  useEffect(() => {
    if (!introComplete) return;

    const videoEl = videoRef.current;
    const landingEl = landingRef.current;
    if (!videoEl || !landingEl) return;

    // Measure positions at current scroll (delta is scroll-independent)
    const videoRect = videoEl.getBoundingClientRect();
    const landingRect = landingEl.getBoundingClientRect();

    const scaleTarget = landingRect.width / videoRect.width;
    const deltaY =
      landingRect.top +
      landingRect.height / 2 -
      (videoRect.top + videoRect.height / 2);

    const tween = gsap.to(videoEl, {
      scale: scaleTarget,
      y: deltaY,
      ease: "none",
      scrollTrigger: {
        trigger: scope.current,
        start: "bottom bottom",
        end: "bottom 20%",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [introComplete]);

  return (
    <>
      {/* Fixed Navigation — top right */}
      <div className="fixed top-6 right-6 z-50 uppercase">
        <Navigation sections={sections} startAnimation={introComplete} />
      </div>

      <main
        ref={scope}
        className="flex flex-col h-screen w-full gap-8 px-4 max-w-7xl mx-auto"
      >
        {/* Weekly Stats */}
        <div className="flex w-full py-4 uppercase">
          <WeeklyStats startAnimation={introComplete} />
        </div>

        {/* Video Section */}
        <div className="flex-1 min-h-0 flex items-center justify-center w-full [container-type:size]">
          <div
            ref={videoRef}
            className="video-outer relative z-10 aspect-2/1 w-[min(100%,calc(100cqh*2))] rounded-2xl overflow-hidden"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            <div
              className="video-bg w-full h-full"
              style={{ backgroundColor: "#fcd34d" }}
            />

            {/* Persistent text overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 pointer-events-none text-background">
              <div className="flex gap-3">
                <span
                  className="intro-1 text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
                  style={{ opacity: 0 }}
                >
                  I LIKE
                </span>
                <span
                  className="intro-2 text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
                  style={{ opacity: 0 }}
                >
                  MAKING THINGS
                </span>
              </div>
              <div className="overflow-hidden">
                <span
                  className="rotate-word block font-mono text-3xl md:text-4xl lg:text-5xl tracking-widest uppercase"
                  style={{ opacity: 0 }}
                >
                  {currentWord}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Text */}
        <HeroText startAnimation={introComplete} />
      </main>

      {/* Video landing area */}
      <div className="w-full px-4 max-w-7xl mx-auto py-4">
        <div ref={landingRef} className="aspect-2/1 w-full rounded-2xl" />
      </div>

      {/* About Section */}
      <section className="w-full px-4 max-w-7xl mx-auto py-16">
        <h2 className="text-4xl font-bold uppercase">ABOUT</h2>
        <p className="mt-4 text-lg text-muted">
          Placeholder for the about section.
        </p>
      </section>
    </>
  );
}
