"use client";

import { useAnimate } from "framer-motion";
import { useEffect } from "react";
import { Logo } from "./Logo";
import { ArrowDown } from "lucide-react";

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
      ]);

      // 2.2 Software engineer shoots in from left
      await animate(
        ".anim-scroll",
        { x: ["-24px", "0px"], opacity: [0, 1] },
        { duration: 0.4, ease: "easeOut" },
      );

      // 200ms delay, then dot + location pop in
      await new Promise<void>((r) => setTimeout(r, 200));
      animate(".anim-arrow", { opacity: [0, 1] }, { duration: 0.2 });
    };

    run();
  }, [animate, startAnimation]);

  return (
    <div
      ref={scope}
      className="relative z-0 flex flex-col items-end w-full gap-1.5 pb-2"
    >
      <div className="flex justify-between gap-4 w-full">
        {/* NAME */}
        <div className="overflow-hidden w-full">
          <h1
            className="anim-name flex gap-4 text-4xl md:text-5xl lg:text-7xl font-black"
            style={{ transform: "translateY(100%)" }}
          >
            <Logo className="w-16 h-16" />
            <span>TCHANWANGSA</span>
          </h1>
        </div>

        {/* ROLE + LOCATION */}
        <div className="flex items-end gap-2 text-base md:text-lg lg:text-xl uppercase">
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
