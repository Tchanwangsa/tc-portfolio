import { Header } from "@/components/Header";
import { Logo } from "@/components/Logo";

export interface Section {
  title: string;
  ref?: React.RefObject<HTMLDivElement>; // Ref (for scrolling, later)
}

const SECTIONS: Section[] = [
  {
    title: "ABOUT",
  },
  {
    title: "WORK",
  },
  {
    title: "VALUES",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col h-screen w-screen gap-8 items-center px-6 max-w-7xl mx-auto">
      {/* Top Header (STATS + NAVIGATION) */}
      <Header sections={SECTIONS} />

      {/* Video Section (2:1 aspect ratio) */}
      <div className="relative w-full max-w-4xl aspect-2/1 rounded-2xl overflow-hidden">
        {/* PLACEHOLDER */}
        <div className="w-full h-full bg-amber-300" />
      </div>

      {/* Text Content */}
      <div className="flex flex-col items-start w-full gap-1.5 py-4">
        <div className="flex gap-4 w-full justify-between items-center">
          <span className="text-sm tracking-wide uppercase w-fit whitespace-nowrap">
            LAST UPDATED
          </span>

          {/* Dashed Line (10px dash, 10px gap) */}
          <div
            className="w-full"
            style={{
              height: "1px",
              backgroundImage:
                "repeating-linear-gradient(to right, #45454580 0px, #45454580 10px, transparent 10px, transparent 20px)",
            }}
          />
          <span className="text-sm font-mono tracking-wide uppercase w-fit">
            11/04/2026
          </span>
        </div>
        <h1 className="flex gap-8 text-4xl md:text-5xl lg:text-7xl font-bold">
          <div className="flex items-start gap-2">
            <span>TANAT</span>
            <Logo className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10" />
          </div>
          <span>CHANWANGSA</span>
        </h1>
        <p className="flex items-center gap-6 text-base md:text-lg lg:text-xl tracking-wider uppercase">
          <span>SOFTWARE ENGINEER</span>
          <span className="w-2 h-2 rounded-full bg-foreground" />
          <span>MELBOURNE, BANGKOK</span>
        </p>
      </div>
    </main>
  );
}
