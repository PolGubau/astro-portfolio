import githubContributionsReport from "./github-stats/github-contributions.json";

export interface ContributionDay {
  contributionCount: number;
  date: string;
  color: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface GitHubContributions {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export const githubContributions: GitHubContributions | null =
  githubContributionsReport.source === "github" &&
    githubContributionsReport.weeks.length > 0
    ? {
      totalContributions: githubContributionsReport.totalContributions,
      weeks: githubContributionsReport.weeks,
    }
    : null;


// Keep the 2026 figure meaningful even once the normal activity report rolls
// into the next calendar year. Use the complete calendar when it is available;
// otherwise retain the dated, public GitHub snapshot from 31 December 2026.
const contributionYear = 2026;
const snapshot2026 = {
  total: 7736,
  generatedAt: "2026-12-31T00:23:28.255005+00:00",
};
const allDays = githubContributions?.weeks.flatMap((week) => week.contributionDays) ?? [];
const yearDays = allDays.filter((day) => day.date.startsWith(`${contributionYear}-`));
const hasFullYear = new Set(yearDays.map((day) => day.date)).size === 365;
export const annualGitHubContributions = {
  year: contributionYear,
  total: hasFullYear
    ? yearDays.reduce((sum, day) => sum + day.contributionCount, 0)
    : snapshot2026.total,
  generatedAt: hasFullYear ? githubContributionsReport.generatedAt : snapshot2026.generatedAt,
};
