"use client";

import useSWR from "swr";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { CommitGraph } from "./CommitGraph";
import {
  formatRelativeTime,
  GITHUB_PROFILE_URL,
  type GithubActivity,
} from "./githubActivity";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

/**
 * Closing panel of the projects page: GitHub call-to-action on the left,
 * live 7-day commit-activity graph on the right with the most recently
 * committed repo linked beneath it. Purely presentational reveal — the
 * owning gallery fades this in as its cards float out of frame — so this
 * component only owns its data and layout, not its entrance.
 */
export function GithubSection() {
  const { data: activity } = useSWR<GithubActivity>(
    "/api/github-activity",
    fetcher,
    { revalidateOnFocus: false },
  );

  const hasGraph = activity && activity.days.length > 0;

  return (
    <div className="pointer-events-auto flex w-full flex-col items-center justify-center gap-16 px-[6vw] md:flex-row md:gap-[8vw] lg:gap-[10vw]">
      <a
        href={GITHUB_PROFILE_URL}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-6 md:gap-8"
      >
        <FaGithub aria-hidden className="h-16 w-16 shrink-0 md:h-28 md:w-28" />
        <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight transition-colors group-hover:text-muted md:text-8xl">
          More on
          <br />
          Github
        </h2>
      </a>

      {hasGraph && (
        <div className="flex flex-col items-center gap-6">
          <div className="font-sans text-base font-bold uppercase tracking-widest text-white md:text-lg">
            Activity Graph
          </div>
          <CommitGraph days={activity.days} />
          {activity.lastRepo && (
            <div className="mt-3 flex flex-col items-center gap-1.5">
              <div className="font-sans text-base font-bold uppercase tracking-widest text-white md:text-lg">
                {activity.metric === "commits" ? "Last Commit" : "Last Push"}
              </div>
              <a
                href={activity.lastRepo.url}
                target="_blank"
                rel="noreferrer"
                className="group/repo inline-flex items-center gap-1.5 font-mono text-sm text-muted underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {activity.lastRepo.name}
                <ExternalLink
                  aria-hidden
                  className="h-4 w-4 opacity-60 transition-opacity group-hover/repo:opacity-100"
                />
              </a>
              {activity.lastRepo.pushedAt && (
                <span className="font-mono text-xs text-muted/70">
                  {formatRelativeTime(activity.lastRepo.pushedAt)}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
