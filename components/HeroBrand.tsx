"use client";

import { useAnimate } from "framer-motion";
import { useEffect } from "react";
import { Logo } from "./Logo";

export function HeroBrand({
  startAnimation = true,
}: {
  startAnimation?: boolean;
}) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!startAnimation) return;
    animate(
      ".brand-inner",
      { y: ["100%", "0%"] },
      { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    );
  }, [animate, startAnimation]);

  return (
    <div ref={scope} className="overflow-hidden h-fit">
      <div
        className="brand-inner flex items-center gap-2"
        style={{ transform: "translateY(100%)" }}
      >
        <Logo className="w-10 h-10" />
        <span className="font-sans text-4xl md:text-5xl font-black tracking-tight">
          TCHANWANGSA
        </span>
      </div>
    </div>
  );
}
