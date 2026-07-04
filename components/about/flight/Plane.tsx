/** Top-down airliner pointing right (+x) so gsap autoRotate follows the path. */
function PlaneSilhouette() {
  return (
    <>
      {/* Fuselage */}
      <path d="M58 0 C58 -4.5 50 -7 36 -7 L-36 -7 C-46 -7 -52 -4 -52 0 C-52 4 -46 7 -36 7 L36 7 C50 7 58 4.5 58 0 Z" />
      {/* Wings — swept back */}
      <path d="M14 -6 L-20 -66 L-34 -60 L-14 -6 Z" />
      <path d="M14 6 L-20 66 L-34 60 L-14 6 Z" />
      {/* Tailplane */}
      <path d="M-38 -4 L-58 -28 L-66 -24 L-46 -4 Z" />
      <path d="M-38 4 L-58 28 L-66 24 L-46 4 Z" />
    </>
  );
}

/**
 * Cutout-sticker plane: white halo, bg-matched body, white detail lines.
 * The outer <g> is the motion target — gsap positions + rotates it along
 * the path via the forwarded ref.
 */
export function Plane({ planeRef }: { planeRef: React.Ref<SVGGElement> }) {
  return (
    <g ref={planeRef}>
      <g transform="scale(0.9)">
        {/* Halo pass — fat white stroke behind everything */}
        <g stroke="white" strokeWidth="14" strokeLinejoin="round" fill="white">
          <PlaneSilhouette />
        </g>
        {/* Body pass — bg-matched fill, crisp white outline */}
        <g
          stroke="white"
          strokeWidth="2.5"
          fill="var(--foreground)"
          strokeLinejoin="round"
        >
          <PlaneSilhouette />
        </g>
        {/* Detail lines */}
        <g stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <path d="M44 -3 C50 -2, 50 2, 44 3" />
          <path d="M30 0 L-30 0" strokeDasharray="2 6" />
          <path d="M4 -8 L-24 -56" />
          <path d="M4 8 L-24 56" />
          <path d="M-42 -5 L-56 -22" />
          <path d="M-42 5 L-56 22" />
        </g>
      </g>
    </g>
  );
}
