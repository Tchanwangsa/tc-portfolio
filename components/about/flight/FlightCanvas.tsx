import { CANVAS, FLIGHT_PATH } from "./flightData";
import { FlightNodes } from "./FlightNodes";
import { Plane } from "./Plane";

/** SVG canvas: the dotted path, the city nodes, and the plane. */
export function FlightCanvas({
  pathRef,
  planeRef,
  points,
  active,
}: {
  pathRef: React.Ref<SVGPathElement>;
  planeRef: React.Ref<SVGGElement>;
  points: { x: number; y: number }[];
  active: number;
}) {
  return (
    <svg
      className="block w-full h-auto"
      viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Dotted flight path */}
      <path
        ref={pathRef}
        d={FLIGHT_PATH}
        fill="none"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 24"
        opacity="0.7"
      />

      <FlightNodes points={points} active={active} />
      <Plane planeRef={planeRef} />
    </svg>
  );
}
