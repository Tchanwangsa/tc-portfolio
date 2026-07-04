"use client";

import { useAnimate } from "framer-motion";
import { useEffect } from "react";
import { ArrowDown } from "lucide-react";

export function HeroText({
  startAnimation = true,
}: {
  startAnimation?: boolean;
}) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!startAnimation) return;
    // The sequence awaits between steps; if the hero unmounts mid-run (e.g. a
    // page navigation), scope.current becomes null and framer's selector
    // animate() would call querySelectorAll on it. Bail on any step that
    // resolves after teardown.
    let cancelled = false;
    const run = async () => {
      // 1. Name flips upwards + line draws simultaneously
      await Promise.all([
        animate(
          ".anim-name",
          { y: ["100%", "0%"] },
          { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        ),
      ]);
      if (cancelled || !scope.current) return;

      // 2.2 Software engineer shoots in from left
      await animate(
        ".anim-scroll",
        { x: ["-24px", "0px"], opacity: [0, 1] },
        { duration: 0.4, ease: "easeOut" },
      );
      if (cancelled || !scope.current) return;

      // 200ms delay, then dot + location pop in
      await new Promise<void>((r) => setTimeout(r, 200));
      if (cancelled || !scope.current) return;
      animate(".anim-arrow", { opacity: [0, 1] }, { duration: 0.2 });
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [animate, scope, startAnimation]);

  return (
    <div
      ref={scope}
      className="relative z-0 flex flex-col items-end w-full gap-1.5 pb-2"
    >
      <div className="flex justify-between items-end gap-4 w-full">
        {/* STATUS LINE */}
        <div className="overflow-hidden w-full">
          <h1
            className="anim-name font-sans flex flex-col text-1xl md:text-2xl lg:text-3xl font-black leading-none"
            style={{ transform: "translateY(100%)" }}
          >
            <span>STUDENT DEVELOPER</span>
            <span>PASSIONATE ABOUT AI SOLUTIONS</span>
          </h1>
        </div>

        {/* SCROLL */}
        <div className="flex items-end gap-2 text-base md:text-lg uppercase">
          <span
            className="flex flex-col items-end gap-1 anim-scroll uppercase whitespace-nowrap"
            style={{ opacity: 0, transform: "translateX(-24px)" }}
          >
            <p>SCROLL FOR MORE</p>
          </span>
          <ArrowDown
            className="w-6 h-6 anim-arrow mb-0.5"
            style={{ opacity: 0 }}
          />
        </div>
      </div>
    </div>
  );
}
