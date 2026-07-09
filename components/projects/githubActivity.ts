/**
 * GitHub activity data layer for the closing "more on GitHub" section.
 *
 * Two sources, chosen by the server route depending on whether a token
 * is configured:
 *  - With a token: the GraphQL contribution calendar gives real per-day
 *    commit contribution counts (the green-squares metric).
 *  - Without one: the public events feed, which only exposes pushes —
 *    a coarse fallback so the graph still renders tokenless.
 *
 * This module holds the shared types and the PURE mappers used by the
 * route. It never reads the token itself — secrets live in the route.
 */

export const GITHUB_USERNAME = "Tchanwangsa";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export interface ActivityDay {
  /** Single-letter weekday label (M/T/W/T/F/S/S). */
  label: string;
  count: number;
}

export interface GithubActivity {
  /** Last 7 calendar days, oldest first, ending today. */
  days: ActivityDay[];
  /** Most recently committed-to repo, if known. */
  lastRepo: { name: string; url: string; pushedAt: string | null } | null;
  /** What the counts represent, so the UI can label them honestly. */
  metric: "commits" | "pushes";
}

/** "3 hours ago", "2 days ago", "just now" — coarse relative time for a
 * commit timestamp. Returns "" for a missing/unparseable value. */
export function formatRelativeTime(iso: string | null, now = new Date()): string {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const mins = Math.floor((now.getTime() - then) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years === 1 ? "" : "s"} ago`;
}

const DAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

/** Local-midnight timestamp for the day `offset` days before `from`. */
function dayStart(from: Date, offset: number): number {
  const d = new Date(from);
  d.setDate(d.getDate() - offset);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Empty seven-day frame ending today, so a source can fill only the
 * days it has data for and leave the rest at zero. */
function emptyWeek(now: Date): { start: number; day: ActivityDay }[] {
  return Array.from({ length: 7 }, (_, i) => {
    const start = dayStart(now, 6 - i);
    return { start, day: { label: DAY_LETTERS[new Date(start).getDay()], count: 0 } };
  });
}

// --- Public events feed (fallback: pushes only) --------------------------

export interface GithubEvent {
  type: string;
  created_at: string;
  repo: { name: string };
}

/** Fold a public events feed into push-per-day counts + latest repo. */
export function fromEvents(events: GithubEvent[], now = new Date()): GithubActivity {
  const pushes = events.filter((e) => e.type === "PushEvent");
  const frame = emptyWeek(now);
  for (const e of pushes) {
    const start = dayStart(new Date(e.created_at), 0);
    const slot = frame.find((f) => f.start === start);
    if (slot) slot.day.count += 1;
  }
  // Feed is newest-first, so the first push is the most recent one.
  const latest = pushes[0];
  return {
    days: frame.map((f) => f.day),
    lastRepo: latest
      ? {
          name: latest.repo.name,
          url: `https://github.com/${latest.repo.name}`,
          pushedAt: latest.created_at,
        }
      : null,
    metric: "pushes",
  };
}

// --- GraphQL contribution calendar (real commit contributions) -----------

export interface ContributionDay {
  date: string;
  contributionCount: number;
}

/** Fold the contribution calendar + latest-pushed repo into the graph. */
export function fromCalendar(
  contributionDays: ContributionDay[],
  latestRepo: { nameWithOwner: string; url: string; pushedAt: string } | null,
  now = new Date(),
): GithubActivity {
  const frame = emptyWeek(now);
  for (const cd of contributionDays) {
    // Calendar dates are YYYY-MM-DD at UTC midnight; parse as local.
    const [y, m, d] = cd.date.split("-").map(Number);
    const start = new Date(y, m - 1, d).setHours(0, 0, 0, 0);
    const slot = frame.find((f) => f.start === start);
    if (slot) slot.day.count = cd.contributionCount;
  }
  return {
    days: frame.map((f) => f.day),
    lastRepo: latestRepo
      ? {
          name: latestRepo.nameWithOwner,
          url: latestRepo.url,
          pushedAt: latestRepo.pushedAt,
        }
      : null,
    metric: "commits",
  };
}
