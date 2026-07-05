"use client";

import { Logo } from "./Logo";
import { useRiseIn } from "@/hooks/useRiseIn";

export function HeroBrand({
  startAnimation = true,
}: {
  startAnimation?: boolean;
}) {
  const scope = useRiseIn({ enabled: startAnimation, duration: 0.7 });

  return (
    <div ref={scope} className="overflow-hidden h-fit">
      <div
        className="rise-item flex items-center gap-2"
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
