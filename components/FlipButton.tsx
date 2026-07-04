import Link from "next/link";

/**
 * Flip button — same hover treatment as the home-screen nav buttons,
 * inverted for a dark canvas: white square outline, a white panel flips up
 * from below and the label pops back in as black. Purely presentational;
 * forwards every Link prop (href, transitionTypes, onNavigate, …).
 */
export function FlipButton({
  children,
  className = "",
  ...linkProps
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      {...linkProps}
      className={`group relative overflow-hidden cursor-pointer border border-white px-8 py-3 font-sans text-sm uppercase text-white ${className}`}
    >
      {/* Hover panel — white bg flips up from below */}
      <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
        <div className="absolute inset-0 bg-white" />
      </div>
      <span className="relative block overflow-hidden leading-none">
        {/* Base label (white) — shoots up and clips out on hover */}
        <span className="block text-center transition-transform duration-500 ease-out group-hover:-translate-y-[150%] font-medium">
          {children}
        </span>
        {/* Clone — pops in from below in black on hover */}
        <span className="absolute inset-0 flex items-center justify-center translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0 text-black font-medium">
          {children}
        </span>
      </span>
    </Link>
  );
}
