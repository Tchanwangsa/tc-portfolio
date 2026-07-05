"use client";

import { useEffect, useState } from "react";

/** Time for a panel to drop in, present its text, then yield to the next. */
const INTRO_STEP_MS = 1800;
/** Pause after the last panel presents before hover takes over. */
const SETTLE_MS = 1000;

export interface ShowcaseState {
  /** How many panels have flowed in so far (panels render in this order). */
  enteredCount: number;
  /** Index of the panel currently expanded; all others fold to spines. */
  expandedIndex: number;
  /** Intro choreography finished — hover/focus now drives the expansion. */
  interactive: boolean;
  /** Request expansion of a panel (ignored until interactive). */
  activate: (index: number) => void;
}

/**
 * State machine for the hobbies showcase intro + hover phases.
 *
 * Intro: panels enter one at a time; the newest panel is the expanded one,
 * earlier panels sit folded. After the last panel has presented and a short
 * settle pause, the showcase becomes interactive and expansion follows the
 * last hovered/focused panel (starting from the first).
 *
 * Pass `skipIntro` (e.g. for reduced motion) to start fully interactive.
 */
export function useHobbyShowcase(
  count: number,
  skipIntro = false,
): ShowcaseState {
  const [enteredCount, setEnteredCount] = useState(skipIntro ? count : 1);
  const [interactive, setInteractive] = useState(skipIntro);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (skipIntro || interactive) return;
    if (enteredCount < count) {
      const t = setTimeout(
        () => setEnteredCount((n) => n + 1),
        INTRO_STEP_MS,
      );
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => setInteractive(true),
      INTRO_STEP_MS + SETTLE_MS,
    );
    return () => clearTimeout(t);
  }, [enteredCount, count, interactive, skipIntro]);

  return {
    enteredCount,
    expandedIndex: interactive ? active : enteredCount - 1,
    interactive,
    activate: (index) => {
      if (interactive) setActive(index);
    },
  };
}
