export function WeeklyStats() {
  return (
    <div className="flex gap-6 h-fit">
      <h2 className="flex flex-col text-2xl tracking-wider">
        <span>WEEKLY</span>
        <span>STATS</span>
      </h2>
      <div className="w-[1.5px] bg-foreground/80" />
      <div className="flex flex-col justify-between text-sm font-mono">
        <span>+x KM RAN</span>
        <span>+x COMMITS</span>
        <span>+x LINES</span>
      </div>
    </div>
  );
}
