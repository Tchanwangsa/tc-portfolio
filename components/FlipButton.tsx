import Link from "next/link";
import { FlipLabel } from "@/components/FlipLabel";

/**
 * Flip button — FlipLabel inverted for a dark canvas, framed in a white
 * square outline. Purely presentational; forwards every Link prop
 * (href, transitionTypes, onNavigate, …).
 */
export function FlipButton({
  children,
  className = "",
  ...linkProps
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      {...linkProps}
      className={`group relative overflow-hidden cursor-pointer border border-white px-8 py-3 font-sans text-sm uppercase text-white font-medium ${className}`}
    >
      <FlipLabel>{children}</FlipLabel>
    </Link>
  );
}
