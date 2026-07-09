import type { ActivityDay } from "./githubActivity";

/** Zero-activity days still show a short stub so the week reads as a
 * complete row of bars, not a gap-toothed one. */
const MIN_BAR_FRACTION = 0.16;

/**
 * Seven-day activity graph: thick baseline-aligned bars with a mono
 * weekday letter under each, tallest bar pegged to the busiest day.
 * Purely presentational — feed it any week of ActivityDay values.
 */
export function CommitGraph({ days }: { days: ActivityDay[] }) {
  const max = Math.max(1, ...days.map((d) => d.count));

  return (
    <div
      role="img"
      aria-label={`Push activity, last 7 days: ${days
        .map((d) => `${d.label} ${d.count}`)
        .join(", ")}`}
      className="flex items-end gap-5 md:gap-8"
    >
      {days.map((day, i) => {
        const fraction =
          MIN_BAR_FRACTION + (1 - MIN_BAR_FRACTION) * (day.count / max);
        return (
          <div key={i} className="flex flex-col items-center gap-3">
            <div className="flex h-36 items-end md:h-52">
              <div
                className="w-4 bg-white md:w-5"
                style={{ height: `${fraction * 100}%` }}
              />
            </div>
            <span className="font-mono text-sm text-muted">{day.label}</span>
          </div>
        );
      })}
    </div>
  );
}
