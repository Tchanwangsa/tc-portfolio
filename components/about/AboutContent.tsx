import Image from "next/image";

export function AboutContent() {
  return (
    <section className="w-full px-4 max-w-7xl mx-auto py-16">
      <AboutMe />

      <h2 className="text-5xl font-bold uppercase font-display">
        BEYOND THE KEYBOARD
      </h2>
      <p className="my-4 text-lg text-muted">
        Placeholder for the about section.
      </p>
    </section>
  );
}

function AboutMe() {
  return (
    <div className="h-screen flex gap-8 py-4">
      <div className="my-4 flex flex-col gap-4">
        <h2 className="text-xl font-bold uppercase font-display">ABOUT ME</h2>

        <p className="text-3xl text-muted leading-normal">
          Hi there I&apos;m Tanat, currently a final year Computer Science
          student at the University of Melbourne. I mainly do full stack web
          development using NextJS and Supabase. I have a passion for building
          projects and have been working on small projects since middle school.
          Checkout my coding journey by clicking the button or scroll down to
          find out more about me!
        </p>
        {/* Button to navigate to a coding journey subpage */}
        <button className="px-6 py-3 bg-foreground text-background uppercase font-mono tracking-wide rounded hover:bg-foreground/80 transition w-fit">
          MY CODING JOURNEY
        </button>
      </div>
      <div className="flex-none aspect-[17/20] flex flex-col h-full rounded-2xl overflow-hidden">
        {/* Top: landscape banner */}
        <div className="bg-gray-500 w-full aspect-[17/14] flex-none" />
        {/* Bottom row: 2 squares + 2 stacked longs */}
        <div className="flex flex-1 min-h-0">
          <div className="bg-blue-300 aspect-square h-full flex-none" />
          <div className="bg-red-300 aspect-square h-full flex-none" />
          <div className="flex flex-col flex-1 min-h-0">
            <div className="bg-green-300 w-full flex-1" />
            <div className="bg-yellow-300 w-full flex-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
