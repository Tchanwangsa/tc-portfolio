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
      <div className="flex flex-col gap-4 items-center">
        <Logo bare className="w-16 h-16 md:w-20 md:h-20" />
        <p className="max-w-xs font-sans text-md md:text-lg font-medium text-white/80 text-justify [text-align-last:justify]">
          Welcome to my portfolio! I&#39;m a passionate developer who has built
          vatiety of projects currently taking a strong interest in AI. Click on
          the links to find out more about my projects!
        </p>
      </div>

      <div className="flex flex-col items-stretch gap-4 font-sans text-sm uppercase">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href ?? "#"}
            transitionTypes={["nav-up"]}
            className="group relative overflow-hidden cursor-pointer px-8 py-3"
          >
            {/* Hover panel — white bg flips up from below */}
            <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
              <div className="absolute inset-0 bg-white" />
            </div>
            <span className="relative block overflow-hidden leading-none">
              {/* Base text (white) — shoots up and clips out on hover */}
              <span className="block text-center transition-transform duration-500 ease-out group-hover:-translate-y-[150%] font-medium">
                {section.title}
              </span>
              {/* Clone — pops in from below in black on hover */}
              <span className="absolute inset-0 flex items-center justify-center translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0 text-black font-medium">
                {section.title}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
