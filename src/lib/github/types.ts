import { z } from "zod";

export const GitHubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  homepage: z.preprocess(
    (val) => (val === "" ? null : val),
    z.string().url().nullable(),
  ),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  pushed_at: z.string(),
  archived: z.boolean(),
  disabled: z.boolean(),
  private: z.boolean(),
});

export const GitHubReposArraySchema = z.array(GitHubRepoSchema);

export type GitHubRepo = z.infer<typeof GitHubRepoSchema>;

export interface ProcessedRepo {
  id: number;
  name: string;
  displayName: string;
  description: string | null;
  htmlUrl: string;
  homepageUrl: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}
