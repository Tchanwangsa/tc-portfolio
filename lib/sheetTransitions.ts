/**
 * View-transition configs for the sheet navigation stack:
 *
 *   home (root) ← about (mid) ← journey / hobbies / contact (leaf)
 *
 * "nav-up" moves toward a leaf (both pages slide up as one sheet);
 * "nav-down" moves toward home (the incoming page slides down over the
 * held outgoing page). Each page picks its role once — the keyframes live
 * in globals.css. Spread into <ViewTransition {...SHEET_MID}>.
 */

type SheetRole = {
  enter: Record<string, string>;
  exit: Record<string, string>;
  default: string;
};

/** Bottom of the stack (home): pages only ever slide up away from it. */
export const SHEET_ROOT: SheetRole = {
  enter: { "nav-down": "sheet-home-in", default: "none" },
  exit: { "nav-up": "sheet-up-out", default: "none" },
  default: "none",
};

/** Middle of the stack (about hub): navigates both directions. */
export const SHEET_MID: SheetRole = {
  enter: { "nav-up": "sheet-up-in", "nav-down": "sheet-home-in", default: "none" },
  exit: { "nav-up": "sheet-up-out", "nav-down": "sheet-hold", default: "none" },
  default: "none",
};

/** Top of the stack (journey, hobbies, contact, projects): only entered from below. */
export const SHEET_LEAF: SheetRole = {
  enter: { "nav-up": "sheet-up-in", default: "none" },
  exit: { "nav-down": "sheet-hold", default: "none" },
  default: "none",
};
