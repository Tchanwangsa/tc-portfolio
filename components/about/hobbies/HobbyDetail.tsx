"use client";

import { motion } from "framer-motion";
import type { Hobby } from "./hobbiesData";

/**
 * Expanded-state overlay: title + description card floating over the video
 * (top-left, per the hobbies sketch). Purely presentational.
 */
export function HobbyDetail({
  hobby,
  visible,
}: {
  hobby: Hobby;
  visible: boolean;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 flex items-start p-6 pt-24 md:p-10 md:pt-24"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
      transition={{ duration: 0.35, delay: visible ? 0.3 : 0 }}
    >
      <div className="max-w-sm rounded-2xl bg-black/35 p-6 backdrop-blur-sm">
        <h2 className="font-display text-3xl md:text-5xl font-black uppercase text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.9)]">
          {hobby.label}
        </h2>
        <p className="mt-3 text-sm md:text-base leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
          {hobby.description}
        </p>
      </div>
    </motion.div>
  );
}
