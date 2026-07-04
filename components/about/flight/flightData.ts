/** Flight-journey data: path geometry + milestone content. No rendering. */

export interface Milestone {
  /** Progress along the flight path (0–1) where this node sits. */
  at: number;
  code: string;
  subheading: string;
  heading: string;
  body: string;
  /** Text block position (percent of section height). */
  top: string;
  side: "left" | "right";
}

export const MILESTONES: Milestone[] = [
  {
    at: 0.12,
    code: "BKK, TH",
    subheading: "2005-2019",
    heading: "01. BANGKOK",
    body: "Born and raised in Bangkok — where a family computer and too much free time sparked an obsession with making things on a screen.",
    top: "14%",
    side: "right",
  },
  {
    at: 0.32,
    code: "AKL, NZ",
    subheading: "2019-2023",
    heading: "02. AUCKLAND",
    body: "A move across the world. New school, new culture, and the first real lines of code — small projects that made the big move feel like home.",
    top: "40%",
    side: "left",
  },
  {
    at: 0.59,
    code: "MEL, AU",
    subheading: "2024-2026",
    heading: "03. MELBOURNE",
    body: "Final-year Computer Science at the University of Melbourne — building full-stack products with Next.js and chasing everything AI.",
    top: "62%",
    side: "right",
  },
];

// Flight path — enters top-right (clear of the intro text), curls down into a
// left loop (text right), swings across to the right (text left), a final left
// curl at the bottom (text right), then a short flat cruise, banks 90° and
// dives straight down off the bottom.
export const FLIGHT_PATH =
  "M 1500 200 " +
  "C 1150 120, 950 160, 820 320 " +
  "C 650 520, 380 560, 300 760 " +
  "C 230 940, 420 1080, 640 1120 " +
  "C 900 1170, 1130 1220, 1180 1420 " +
  "C 1230 1620, 1080 1760, 850 1800 " +
  "C 620 1840, 420 1900, 380 2080 " +
  "C 350 2230, 520 2320, 780 2340 " +
  "L 1040 2340 " +
  "C 1090 2340, 1120 2370, 1120 2440 " +
  "L 1120 3000";

/** viewBox dimensions the path + nodes are authored against. */
export const CANVAS = { width: 1440, height: 3000 } as const;

// Progress at which the outro ("what's next") reveals — just past the 90°
// corner (which ends ~0.894), as the plane starts its dive.
export const OUTRO_AT = 0.9;
