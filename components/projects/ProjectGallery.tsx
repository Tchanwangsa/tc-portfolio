"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { ScrollTopButton } from "@/components/about/flight/ScrollTopButton";
import { FLIP_SPRING } from "./fanLayout";
import { GALLERY_PROJECTS, type GalleryProjectData } from "./galleryData";
import { GalleryCard } from "./GalleryCard";

/**
 * Per-column choreography, alternating far/near (all units vh):
 *  - `travel`/`stops`: three-point curve over the pinned scroll — peek,
 *    then fly up through the viewport so every card gets its moment.
 *  - `velFactor`: how hard scroll velocity kicks the column off its track.
 *    Near columns get the big factor, so any scroll burst visibly shears
 *    the layers apart — that's the depth sell.
 *  - `fadeIn`: far columns start ghosted and solidify as they fly in;
 *    near columns arrive fully visible.
 */
interface ColumnConfig {
  top: number;
  stops: number[];
  /** First two travel points (peek, mid-flight) in vh. The final point is
   * computed per column so its last card exits the viewport entirely —
   * cards never settle into a grid. */
  entry: [number, number];
  velFactor: number;
  fadeIn: boolean;
}

// Final stops land before ~0.72 so every column is out of frame with
// scroll to spare — the closing panel fades into that cleared viewport.
const COLUMNS: ColumnConfig[] = [
  { top: 0, stops: [0, 0.22, 0.72], entry: [100, 88], velFactor: 2, fadeIn: true },
  { top: 8, stops: [0, 0.1, 0.66], entry: [96, 52], velFactor: 7, fadeIn: false },
  { top: 4, stops: [0, 0.16, 0.7], entry: [98, 74], velFactor: 4, fadeIn: true },
];

/** Once the cards have cleared, the closing panel fades up into the same
 * pinned viewport over this progress window — cards gone by ~0.72, panel
 * fully in and resting by ~0.92. */
const CLOSING_IN = [0.75, 0.92];

/** Approximate vertical rhythm of one card (panel + caption + gap) and the
 * height of the card itself, in vh — used to locate each card's edges
 * within its column when timing fades. */
const STRIDE_VH = 52;
const CARD_HEIGHT_VH = 46;

/** A card stays fully visible until its BOTTOM edge climbs past this
 * viewport position (vh from the top), then fades down, hitting
 * EXITED_OPACITY exactly as the bottom edge crosses the viewport top. */
const FADE_START_VH = 80;
const EXITED_OPACITY = 0.05;

/** Title zone (vh from viewport top): a card starts eating the title when
 * its top passes TITLE_BOTTOM and has swallowed it by TITLE_GONE. */
const TITLE_BOTTOM_VH = 22;
const TITLE_GONE_VH = 10;

/** Hard cap on the velocity kick so a scroll fling can't tear the layout. */
const MAX_KICK_VH = 12;

/** Deal items into `columnCount` columns round-robin, preserving order. */
function distributeRoundRobin<T>(items: T[], columnCount: number): T[][] {
  const columns: T[][] = Array.from({ length: columnCount }, () => []);
  items.forEach((item, i) => columns[i % columnCount].push(item));
  return columns;
}

/** Full travel curve for a column: the two configured entry points plus a
 * computed exit — the y where the column's LAST card's bottom edge crosses
 * the viewport top, i.e. the whole column is out of frame. */
function columnTravel(column: ColumnConfig, cardCount: number): number[] {
  const exit = -(column.top + (cardCount - 1) * STRIDE_VH + CARD_HEIGHT_VH);
  return [...column.entry, exit];
}

/**
 * Project gallery — the scroll-locked wall closing the projects page.
 * While pinned, the title pops in, then three card columns fly up from
 * the bottom edge at alternating depths and climb clean through the
 * viewport until every card has left the top — no resting grid.
 * The title stays visible until the first card physically overlaps it;
 * each card fades from FADE_START_VH down to EXITED_OPACITY as its
 * bottom edge crosses out the top. Once the cards clear, the optional
 * `closing` slot fades up into the same pinned viewport, so the panel
 * appears exactly where the cards vanished. Reduced motion renders a
 * static grid with the closing slot beneath it.
 */
export function ProjectGallery({
  reducedMotion,
  closing,
}: {
  reducedMotion: boolean;
  closing?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, FLIP_SPRING);

  // Springed scroll velocity → per-column shear. Raw progress (not the
  // smoothed one) so the kick leads the motion instead of trailing it.
  const velocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(velocity, { stiffness: 120, damping: 30 });

  const columns = distributeRoundRobin(GALLERY_PROJECTS, COLUMNS.length);

  // One base track per column, shared with the column itself so the title
  // fade below reads the exact same motion the cards render with. Travel
  // ends at each column's computed exit point (all cards out of frame).
  const base0 = useTransform(progress, COLUMNS[0].stops, columnTravel(COLUMNS[0], columns[0].length));
  const base1 = useTransform(progress, COLUMNS[1].stops, columnTravel(COLUMNS[1], columns[1].length));
  const base2 = useTransform(progress, COLUMNS[2].stops, columnTravel(COLUMNS[2], columns[2].length));
  const bases = [base0, base1, base2];

  // Entry progress: 0 when the gallery's top crosses the viewport bottom,
  // 1 when the pin engages — drives the title so it slams in while the
  // section is still sliding up, the beat the previous scene ends.
  const { scrollYProgress: enterProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  // Title: fades in during entry, then holds until whichever column's lead
  // card actually reaches it (top + y = the card's viewport position).
  const titleIn = useTransform(enterProgress, [0.55, 0.85], [0, 1]);
  const fade0 = useTransform(
    base0,
    [TITLE_GONE_VH - COLUMNS[0].top, TITLE_BOTTOM_VH - COLUMNS[0].top],
    [0, 1],
  );
  const fade1 = useTransform(
    base1,
    [TITLE_GONE_VH - COLUMNS[1].top, TITLE_BOTTOM_VH - COLUMNS[1].top],
    [0, 1],
  );
  const fade2 = useTransform(
    base2,
    [TITLE_GONE_VH - COLUMNS[2].top, TITLE_BOTTOM_VH - COLUMNS[2].top],
    [0, 1],
  );
  const titleOpacity = useTransform(
    [titleIn, fade0, fade1, fade2],
    (v: number[]) => Math.min(...v),
  );
  const titleY = useTransform(enterProgress, [0.55, 0.85], ["4vh", "0vh"]);

  // Closing panel reveal: fades up into the cleared viewport, and only
  // captures pointer events once it is actually on screen.
  const closingOpacity = useTransform(progress, CLOSING_IN, [0, 1]);
  const closingY = useTransform(progress, CLOSING_IN, ["6vh", "0vh"]);
  const closingPointer = useTransform(closingOpacity, (o) =>
    o > 0.5 ? "auto" : "none",
  );

  const [revealed, setRevealed] = useState(false);
  useMotionValueEvent(enterProgress, "change", (v) =>
    setRevealed(v > 0.6),
  );

  if (reducedMotion) {
    return (
      <section className="relative">
        <div className="flex h-[30vh] items-center justify-center px-4 text-center">
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
            Project Gallery
          </h2>
        </div>
        <div className="flex items-start gap-[2vw] px-[3vw] pb-[16vh]">
          {columns.map((columnProjects, i) => (
            <div
              key={COLUMNS[i].top}
              style={{ marginTop: `${COLUMNS[i].top}vh` }}
              className="flex flex-1 flex-col gap-[8vh]"
            >
              {columnProjects.map((project) => (
                <GalleryCard key={project.id} project={project} />
              ))}
            </div>
          ))}
        </div>
        {closing && <div className="px-[6vw] pb-[16vh]">{closing}</div>}
        <div className="relative h-[20vh]">
          <ScrollTopButton revealed />
        </div>
      </section>
    );
  }

  return (
    // Pin height sets climb pace: columns travel ~200vh (entry to full
    // exit), so the scroll runway must stay well past that.
    <section ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="flex items-start justify-center px-4 pt-[7vh] text-center"
        >
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
            Project Gallery
          </h2>
        </motion.div>

        <div className="absolute inset-0 z-10 flex items-start gap-[2vw] px-[3vw]">
          {columns.map((columnProjects, i) => (
            <GalleryColumn
              key={COLUMNS[i].top}
              projects={columnProjects}
              column={COLUMNS[i]}
              base={bases[i]}
              progress={progress}
              velocity={smoothVelocity}
            />
          ))}
        </div>

        {closing && (
          <motion.div
            style={{ opacity: closingOpacity }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            <motion.div
              style={{ y: closingY, pointerEvents: closingPointer }}
              className="w-full"
            >
              {closing}
            </motion.div>
          </motion.div>
        )}

        <ScrollTopButton revealed={revealed} />
      </div>
    </section>
  );
}

interface GalleryColumnProps {
  projects: GalleryProjectData[];
  column: ColumnConfig;
  /** The column's base travel track, computed once by the parent. */
  base: MotionValue<number>;
  progress: MotionValue<number>;
  velocity: MotionValue<number>;
}

function GalleryColumn({
  projects,
  column,
  base,
  progress,
  velocity,
}: GalleryColumnProps) {
  // Scrolling down = positive velocity = column shoved further up its
  // track; the shove scales with the column's depth factor.
  const kick = useTransform(velocity, (v) =>
    Math.max(-MAX_KICK_VH, Math.min(MAX_KICK_VH, -v * column.velFactor)),
  );
  const yNum = useTransform([base, kick], ([b, k]: number[]) => b + k);
  const y = useMotionTemplate`${yNum}vh`;

  const opacity = useTransform(
    progress,
    [column.stops[0], column.stops[1] + 0.2],
    column.fadeIn ? [0.15, 1] : [1, 1],
  );

  return (
    <motion.div
      style={{ y, opacity, marginTop: `${column.top}vh` }}
      className="flex flex-1 flex-col gap-[8vh]"
    >
      {projects.map((project, idx) => (
        <FadingCard
          key={project.id}
          project={project}
          index={idx}
          colTop={column.top}
          columnY={yNum}
        />
      ))}
    </motion.div>
  );
}

interface FadingCardProps {
  project: GalleryProjectData;
  index: number;
  colTop: number;
  columnY: MotionValue<number>;
}

/** Fades its card out over the top of its climb: fully visible until the
 * card's BOTTOM edge climbs past FADE_START_VH, then eases down to
 * EXITED_OPACITY exactly as the bottom edge crosses the viewport top
 * (card fully out of frame). The bottom edge sits at
 * colTop + columnY + slot + card height in viewport terms. */
function FadingCard({ project, index, colTop, columnY }: FadingCardProps) {
  const bottomOffset = colTop + index * STRIDE_VH + CARD_HEIGHT_VH;
  const opacity = useTransform(
    columnY,
    [-bottomOffset, FADE_START_VH - bottomOffset],
    [EXITED_OPACITY, 1],
  );

  return (
    <motion.div style={{ opacity }}>
      <GalleryCard project={project} />
    </motion.div>
  );
}
