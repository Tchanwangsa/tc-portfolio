"use client";

import { motion } from "framer-motion";

/**
 * Folded-state overlay: the hobby name running top-to-bottom along the
 * narrow spine. Purely presentational — visibility is driven by the parent.
 */
export function HobbySpine({
  label,
  visible,
}: {
  label: string;
  visible: boolean;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3, delay: visible ? 0.3 : 0 }}
    >
      <span className="[writing-mode:vertical-rl] font-display text-xl md:text-2xl font-black uppercase tracking-widest text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
        {label}
      </span>
    </motion.div>
  );
}
