/**
 * A single story block: mono subheading, big heading, body, optional action.
 * Purely presentational — reveals (fade + rise) when `revealed` flips true.
 * Positioning is supplied by the caller via `positionClassName`.
 */
export function StoryCard({
  subheading,
  heading,
  body,
  revealed,
  align,
  positionClassName,
  style,
  children,
}: {
  subheading: string;
  heading: React.ReactNode;
  body: string;
  revealed: boolean;
  align: "left" | "right";
  positionClassName: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      style={style}
      className={`absolute ${positionClassName} ${
        align === "right" ? "text-right items-end" : "items-start"
      } max-w-xl flex flex-col gap-4 transition-all duration-700 ease-out ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <span className="font-mono text-sm tracking-[0.3em] text-white/50 uppercase">
        {subheading}
      </span>
      <h2 className="font-sans text-4xl md:text-6xl font-black uppercase leading-[0.95] text-white">
        {heading}
      </h2>
      <p className="font-sans text-lg md:text-xl text-white/60 max-w-md leading-relaxed">
        {body}
      </p>
      {children}
    </div>
  );
}
