import { createServerFn } from "@tanstack/react-start";
import { GitHubReposArraySchema, type ProcessedRepo } from "./types";

function formatRepoName(name: string): string {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export const getGithubReposServerFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<ProcessedRepo[]> => {
    try {
      const response = await fetch(
        "https://api.github.com/users/lucaserm/repos?sort=updated&per_page=50",
        {
          headers: { Accept: "application/vnd.github.v3+json" },
        },
      );

      if (!response.ok) return [];

      const data = await response.json();
      const validatedRepos = GitHubReposArraySchema.parse(data);

      const publicRepos = validatedRepos.filter(
        (repo) => !repo.private && !repo.archived && !repo.disabled,
      );

      const processedRepos: ProcessedRepo[] = publicRepos.map((repo) => ({
        id: repo.id,
        name: repo.name,
        displayName: formatRepoName(repo.name),
        description: repo.description,
        htmlUrl: repo.html_url,
        homepageUrl: repo.homepage,
        language: repo.language,
        stargazersCount: repo.stargazers_count,
        forksCount: repo.forks_count,
        createdAt: repo.created_at,
        updatedAt: repo.updated_at,
        pushedAt: repo.pushed_at,
      }));

      return processedRepos.sort((a, b) => {
        if (b.stargazersCount !== a.stargazersCount) {
          return b.stargazersCount - a.stargazersCount;
        }
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
      });
    } catch {
      return [];
    }
  },
);
