/**
 * Intro headline shown over the video while the reveal sequence plays.
 * All motion is driven by useHeroIntro via the .intro-* / .rotate-word
 * class hooks; this component only owns the markup and initial hidden state.
 */
export function IntroText() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none text-white"
      style={{ textShadow: "0 2px 14px rgba(0,0,0,0.45)" }}
    >
      {/* Clip to the text's own bounds so the flip-away disappears exactly
          at the top edge of the line, not the card top. */}
      <div className="overflow-hidden">
        <div className="intro-text flex flex-col items-center gap-1">
          <div className="flex gap-3">
            <span
              className="intro-1 text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
              style={{ opacity: 0 }}
            >
              I LIKE
            </span>
            <span
              className="intro-2 text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
              style={{ opacity: 0 }}
            >
              MAKING THINGS
            </span>
          </div>
          <span
            className="rotate-word block font-mono text-3xl md:text-4xl lg:text-5xl tracking-widest uppercase"
            style={{ opacity: 0 }}
          >
            HAPPEN
          </span>
        </div>
      </div>
    </div>
  );
}
