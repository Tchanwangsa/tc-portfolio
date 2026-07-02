"use client";

import { useAnimate } from "framer-motion";
import { useEffect, useState } from "react";

const STATS = [
  { value: 67, label: "KMS RAN" },
  { value: 67, label: "COMMITS" },
  { value: 67, label: "HRS LISTENED" },
];

export function WeeklyStats({
  startAnimation = true,
}: {
  startAnimation?: boolean;
}) {
  const [scope, animate] = useAnimate();
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    if (!startAnimation) return;
    const run = async () => {
      // Flip the block upwards on load
      await animate(
        ".stats-inner",
        { y: ["100%", "0%"] },
        { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
      );

      // Count up from 0 → target value
      const duration = 1200;
      const startTime = Date.now();

      const tick = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        setCounts(STATS.map((s) => Math.floor(s.value * eased)));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setCounts(STATS.map((s) => s.value));
        }
      };

      requestAnimationFrame(tick);
    };

    run();
  }, [animate, startAnimation]);

  return (
    <div ref={scope} className="flex gap-6 h-fit overflow-hidden">
      <div
        className="stats-inner flex gap-6 h-fit"
        style={{ transform: "translateY(100%)" }}
      >
        <h2 className="flex flex-col text-2xl tracking-wider">
          <span>WEEKLY</span>
          <span>STATS</span>
        </h2>
        <div className="w-[1.5px] bg-foreground/80" />
        <div className="flex flex-col justify-between text-sm font-mono">
          {STATS.map((stat, i) => (
            <span key={stat.label}>
              +{counts[i]} {stat.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
