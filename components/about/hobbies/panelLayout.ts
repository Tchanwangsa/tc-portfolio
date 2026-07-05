import type { PanelState } from "./HobbyPanel";

/** Minimum width of a folded panel's spine. */
export const SPINE_WIDTH = 80;

/**
 * Max aspect ratio (width : height) of the expanded panel — 1:1, so it
 * never grows wider than the screen is tall. Wider screens hand the
 * surplus to the spines.
 */
export const EXPANDED_MAX_RATIO = 1;

/**
 * Single layout pass for the showcase row: every panel's target width in px.
 * Animating pure px values keeps the tweens jitter-free (no flex
 * re-distribution mid-flight).
 *
 * Folded spines always sit at their FINAL layout width (the leftover the
 * 1:1 cap leaves behind, split equally). The expanded panel fills whatever
 * the visible spines don't take — full row width at the start of the intro,
 * narrowing spine-by-spine as panels land, until the fourth panel arrives
 * exactly at the capped width. No end-of-intro resize.
 */
export function computePanelWidths(
  containerWidth: number,
  containerHeight: number,
  states: PanelState[],
): number[] {
  const foldedInFinal = states.length - 1;
  if (foldedInFinal < 1) return states.map(() => containerWidth);

  const cap = Math.min(
    containerHeight * EXPANDED_MAX_RATIO,
    containerWidth - foldedInFinal * SPINE_WIDTH,
  );
  const spineWidth = Math.max(
    SPINE_WIDTH,
    (containerWidth - cap) / foldedInFinal,
  );
  const foldedVisible = states.filter((s) => s === "folded").length;
  const expandedWidth = containerWidth - foldedVisible * spineWidth;

  return states.map((s) => {
    if (s === "hidden") return 0;
    return s === "folded" ? spineWidth : expandedWidth;
  });
}
