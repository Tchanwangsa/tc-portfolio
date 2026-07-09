import {
  fromCalendar,
  fromEvents,
  GITHUB_USERNAME,
  type ContributionDay,
  type GithubActivity,
  type GithubEvent,
} from "@/components/projects/githubActivity";

/**
 * Serves the closing GitHub section's activity. Runs on the server so the
 * personal access token never reaches the client bundle.
 *
 * With GITHUB_TOKEN set, it reads real per-day commit contributions from
 * the GraphQL contribution calendar; without one it falls back to the
 * unauthenticated public events feed (pushes only). Cached for 30 min.
 */

export const revalidate = 1800;

const GQL = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        }
      }
      repositories(
        first: 1
        ownerAffiliations: [OWNER]
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes { nameWithOwner url pushedAt }
      }
    }
  }
`;

async function fetchViaGraphQL(token: string): Promise<GithubActivity> {
  const now = new Date();
  const from = new Date(now);
  from.setDate(from.getDate() - 7);

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: GQL,
      variables: {
        login: GITHUB_USERNAME,
        from: from.toISOString(),
        to: now.toISOString(),
      },
    }),
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`GitHub GraphQL failed: ${res.status}`);

  const json = await res.json();
  const user = json?.data?.user;
  if (!user) throw new Error("GitHub GraphQL returned no user");

  const days: ContributionDay[] =
    user.contributionsCollection.contributionCalendar.weeks.flatMap(
      (w: { contributionDays: ContributionDay[] }) => w.contributionDays,
    );
  const repo = user.repositories.nodes[0] ?? null;
  return fromCalendar(days, repo);
}

async function fetchViaEvents(): Promise<GithubActivity> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`,
    { headers: { Accept: "application/vnd.github+json" }, next: { revalidate } },
  );
  if (!res.ok) throw new Error(`GitHub events failed: ${res.status}`);
  return fromEvents((await res.json()) as GithubEvent[]);
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  try {
    const activity = token ? await fetchViaGraphQL(token) : await fetchViaEvents();
    return Response.json(activity);
  } catch {
    // Never fail the section: fall back to events, then to empty.
    try {
      return Response.json(await fetchViaEvents());
    } catch {
      return Response.json({ days: [], lastRepo: null, metric: "commits" });
    }
  }
}
