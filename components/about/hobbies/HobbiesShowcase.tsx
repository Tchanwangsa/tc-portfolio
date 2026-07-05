"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useHobbyShowcase } from "@/hooks/useHobbyShowcase";
import { HOBBIES } from "./hobbiesData";
import { HobbyPanel, type PanelState } from "./HobbyPanel";
import { computePanelWidths } from "./panelLayout";

/**
 * Hobbies showcase — four full-bleed portrait video panels. Each flows down
 * in turn, presents its text, then folds into a spine while the next enters.
 * Once all four have landed, hover/focus drives which panel expands
 * (starting from the first). Panels keep their order — the expanded one
 * grows in place, capped at a 3:4 aspect ratio with the folded spines
 * sharing the leftover width. Reduced motion skips straight to interactive.
 *
 * Composition root: wires the data to the state machine, measures the row,
 * and hands each panel its target width from one layout pass.
 */
export function HobbiesShowcase() {
  const reducedMotion = useReducedMotion();
  const { enteredCount, expandedIndex, activate } = useHobbyShowcase(
    HOBBIES.length,
    reducedMotion ?? false,
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () =>
      setSize({ width: el.clientWidth, height: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const states = HOBBIES.map((_, i): PanelState => {
    if (i >= enteredCount) return "hidden";
    return i === expandedIndex ? "expanded" : "folded";
  });
  const widths = computePanelWidths(size.width, size.height, states);

  return (
    <div ref={containerRef} className="flex h-dvh w-full overflow-hidden">
      {HOBBIES.map((hobby, i) => (
        <HobbyPanel
          key={hobby.id}
          hobby={hobby}
          state={states[i]}
          width={widths[i]}
          onActivate={() => activate(i)}
        />
      ))}
    </div>
  );
}
