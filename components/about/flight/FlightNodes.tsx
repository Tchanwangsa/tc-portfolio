import { MILESTONES } from "./flightData";

/**
 * City nodes drawn on the path — a dot + code label per milestone, each
 * hidden until the plane has crossed it (active >= i).
 */
export function FlightNodes({
  points,
  active,
}: {
  points: { x: number; y: number }[];
  active: number;
}) {
  return (
    <>
      {points.map((pt, i) => (
        <g key={MILESTONES[i].code} transform={`translate(${pt.x}, ${pt.y})`}>
          <circle
            r="9"
            fill={active >= i ? "white" : "var(--foreground)"}
            stroke="white"
            strokeWidth="3"
            className="transition-all duration-500"
          />
          <text
            x="26"
            y="-18"
            fill="white"
            fontSize="28"
            fontWeight="800"
            className={`font-sans uppercase tracking-wide transition-opacity duration-700 ${
              active >= i ? "opacity-100" : "opacity-0"
            }`}
          >
            {MILESTONES[i].code}
          </text>
        </g>
      ))}
    </>
  );
}
