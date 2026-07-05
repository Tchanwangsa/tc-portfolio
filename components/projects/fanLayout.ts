/**
 * Pure layout math for the projects flip-up rows — no React, no DOM. One
 * place decides how every card starts (leaning back in 3D) and when it
 * travels (its slice of the row's scroll progress); components only render
 * the result.
 */

/** Start-of-scroll pose: cards lie tipped away from the viewer, pivoting on
 * their bottom edge, with a slight outward lean the further a card sits
 * from the middle. Every card ends flat (all zeros). */
export interface FlipPose {
  /** Degrees tipped away from the viewer (needs perspective on the row). */
  rotateX: number;
  /** Degrees of outward lean, negative = leaning left. */
  rotateZ: number;
  /** Px sunk below the row baseline. */
  y: number;
}

export function computeFlipPose(index: number, count: number): FlipPose {
  const offset = index - (count - 1) / 2;
  return {
    rotateX: 55,
    rotateZ: offset * 4,
    y: 90,
  };
}

/** Card width as a CSS clamp, sized so the whole row (with gaps) targets
 * ~94vw regardless of count: fewer cards = bigger panels, more = smaller.
 * The px bounds keep 3 cards from getting comical on ultrawides and 8 from
 * vanishing on laptops. */
export function cardWidth(count: number): string {
  const vw = (94 - count * 2) / count;
  const min = Math.round(90 + 400 / count);
  const max = Math.round(1500 / count);
  return `clamp(${min}px, ${vw.toFixed(2)}vw, ${max}px)`;
}

/** Spring run over the raw scroll progress so the flip eases toward the
 * scroll position instead of tracking it 1:1 — kills the snappy feel. */
export const FLIP_SPRING = { stiffness: 85, damping: 24, mass: 0.5 };

/** Each card rides its own slice of the row's 0→1 scroll progress. The
 * outermost cards flip first and the middle lands last. */
const MAX_STAGGER = 0.35;
const CARD_TRAVEL = 0.6;

export function flipScrollRange(index: number, count: number): [number, number] {
  const offset = Math.abs(index - (count - 1) / 2);
  const maxOffset = (count - 1) / 2;
  const centrality = maxOffset === 0 ? 0 : 1 - offset / maxOffset;
  const start = centrality * MAX_STAGGER;
  return [start, Math.min(start + CARD_TRAVEL, 1)];
}
