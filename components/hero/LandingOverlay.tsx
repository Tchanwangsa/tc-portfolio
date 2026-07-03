import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Section } from "@/app/page";

/**
 * Landing overlay — fades in once the scroll transition settles at full
 * screen. Logo + blurb left, nav buttons right.
 */
export function LandingOverlay({
  sections,
  visible,
}: {
  sections: Section[];
  visible: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 rounded-2xl flex items-center justify-between gap-8 px-[7%] bg-black/30 text-white transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col gap-4">
        <Logo className="w-16 h-16 md:w-20 md:h-20" />
        <p className="max-w-xs font-mono text-sm md:text-base text-white/80">
          I design and build playful, motion-driven things for the web.
        </p>
      </div>

      <div className="flex flex-col items-stretch gap-4">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href ?? "#"}
            transitionTypes={["nav-up"]}
            className="text-center font-mono text-sm uppercase tracking-widest border border-white/60 rounded-full px-10 py-3 bg-white/10 backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-black"
          >
            {section.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
