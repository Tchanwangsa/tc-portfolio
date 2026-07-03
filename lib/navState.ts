/**
 * Cross-route UI state, deliberately module-scoped: it survives client-side
 * navigations (the JS session persists across route changes) but resets on a
 * full page load. This gives the exact lifetime the hero intro needs — it
 * replays on refresh, yet is skipped when returning from a subpage.
 */
let introSeen = false;
let returnToLanding = false;

export function hasSeenIntro(): boolean {
  return introSeen;
}

export function markIntroSeen(): void {
  introSeen = true;
}

/** Called by subpages right before navigating home. */
export function flagReturnToLanding(): void {
  returnToLanding = true;
}

/** Reads and clears the return flag. */
export function consumeReturnToLanding(): boolean {
  const value = returnToLanding;
  returnToLanding = false;
  return value;
}
