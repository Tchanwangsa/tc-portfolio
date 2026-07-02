"use client";

import { useAnimate } from "framer-motion";
import { useEffect } from "react";
import { Logo } from "./Logo";

export function HeroText({
  startAnimation = true,
}: {
  startAnimation?: boolean;
}) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!startAnimation) return;
    const run = async () => {
      // 1. Name flips upwards + line draws simultaneously
      await Promise.all([
        animate(
          ".anim-name",
          { y: ["100%", "0%"] },
          { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        ),
        animate(
          ".anim-line",
          { clipPath: ["inset(0 50% 0 50%)", "inset(0 0% 0 0%)"] },
          { duration: 0.7, ease: [0.33, 1, 0.68, 1] },
        ),
      ]);

      // 2.1 Last updated label + date flip up simultaneously
      animate(
        ".anim-label",
        { y: ["100%", "0%"] },
        { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
      );
      await animate(
        ".anim-date",
        { y: ["100%", "0%"] },
        { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
      );

      // 2.2 Software engineer shoots in from left
      await animate(
        ".anim-role",
        { x: ["-24px", "0px"], opacity: [0, 1] },
        { duration: 0.4, ease: "easeOut" },
      );

      // 200ms delay, then dot + location pop in
      await new Promise<void>((r) => setTimeout(r, 200));
      animate(".anim-dot", { opacity: [0, 1] }, { duration: 0.2 });
      animate(
        ".anim-location",
        { x: ["-12px", "0px"], opacity: [0, 1] },
        { duration: 0.3 },
      );
    };

    run();
  }, [animate, startAnimation]);

  return (
    <div
      ref={scope}
      className="relative z-0 flex flex-col items-start w-full gap-1.5 pb-2"
    >
      {/* LAST UPDATED — LINE — DATE */}
      <div className="flex gap-4 w-full justify-between items-center">
        <div className="overflow-hidden shrink-0">
          <span
            className="anim-label block text-sm tracking-wide uppercase whitespace-nowrap"
            style={{ transform: "translateY(100%)" }}
          >
            LAST UPDATED
          </span>
        </div>

        {/* Dashed line — clips away, draws left to right */}
        <div
          className="anim-line w-full"
          style={{
            height: "1px",
            backgroundImage:
              "repeating-linear-gradient(to right, #45454580 0px, #45454580 10px, transparent 10px, transparent 20px)",
            clipPath: "inset(0 50% 0 50%)",
          }}
        />

        <div className="overflow-hidden shrink-0">
          <span
            className="anim-date block text-sm font-mono tracking-wide uppercase whitespace-nowrap"
            style={{ transform: "translateY(100%)" }}
          >
            11/04/2026
          </span>
        </div>
      </div>

      <div className="flex justify-between gap-4 w-full">
        {/* NAME */}
        <div className="overflow-hidden w-full">
          <h1
            className="anim-name flex gap-8 text-4xl md:text-5xl lg:text-7xl font-bold"
            style={{ transform: "translateY(100%)" }}
          >
            <div className="flex items-start gap-2">
              <span>TANAT</span>
              <Logo className="mt-2 w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10" />
            </div>
            <span>CHANWANGSA</span>
          </h1>
        </div>

        {/* ROLE + LOCATION */}
        <div className="flex items-center gap-6 text-base md:text-lg lg:text-xl tracking-wider uppercase">
          <span
            className="flex flex-col items-end gap-1 anim-role uppercase whitespace-nowrap"
            style={{ opacity: 0, transform: "translateX(-24px)" }}
          >
            <p>FULL-STACK</p>
            <p>SWE</p>
          </span>
          <span
            className="anim-dot w-2 h-2 rounded-full bg-foreground"
            style={{ opacity: 0 }}
          />

          <span
            className="flex flex-col gap-1 anim-location uppercase whitespace-nowrap"
            style={{ opacity: 0, transform: "translateX(-24px)" }}
          >
            <p>MELBOURNE</p>
            <p>BANGKOK</p>
          </span>
        </div>
      </div>
    </div>
  );
}
