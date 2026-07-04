import * as React from "react";

/**
 * Flip-hover label — the shared hover language of every nav control: a
 * panel rises from below while the label shoots up and its clone pops back
 * in with the flipped color scheme.
 *
 * Renders only the panel + label layers; the parent supplies the
 * interactive container and must carry `group relative overflow-hidden`
 * (plus its own padding/border/typography).
 */
export function FlipLabel({
  children,
  panelClassName = "bg-white",
  flipClassName = "text-black",
  align = "center",
  labelClassName = "",
  labelStyle,
}: {
  children: React.ReactNode;
  /** Background of the rising hover panel. */
  panelClassName?: string;
  /** Color scheme of the flipped-in clone label. */
  flipClassName?: string;
  align?: "start" | "center";
  /** Extra classes on the label wrapper (e.g. entrance-animation hooks). */
  labelClassName?: string;
  labelStyle?: React.CSSProperties;
}) {
  const justify = align === "start" ? "justify-start" : "justify-center";
  const textAlign = align === "start" ? "text-left" : "text-center";
  return (
    <>
      {/* Hover panel — flips up from below */}
      <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
        <div className={`absolute inset-0 ${panelClassName}`} />
      </div>
      <span
        className={`relative block overflow-hidden leading-none ${labelClassName}`}
        style={labelStyle}
      >
        {/* Base label — shoots up and clips out on hover */}
        <span
          className={`block ${textAlign} transition-transform duration-500 ease-out group-hover:-translate-y-[150%]`}
        >
          {children}
        </span>
        {/* Clone — pops in from below in the flipped colors on hover */}
        <span
          className={`absolute inset-0 flex items-center ${justify} translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0 ${flipClassName}`}
        >
          {children}
        </span>
      </span>
    </>
  );
}
