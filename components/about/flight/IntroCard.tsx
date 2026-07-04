/** Intro — always visible, top of the journey. */
export function IntroCard() {
  return (
    <div className="absolute top-[3%] left-[7%] max-w-xl flex flex-col gap-4">
      <h1 className="font-sans text-5xl md:text-7xl font-black uppercase leading-[0.95] text-white">
        My journey
      </h1>
      <p className="font-sans text-lg md:text-xl text-white/60 max-w-md leading-relaxed">
        Three cities, one journey — keep scrolling to fly through it.
      </p>
    </div>
  );
}
