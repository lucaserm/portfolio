import { queryOptions } from "@tanstack/react-query";
import { getGithubReposServerFn } from "./server";

export const githubReposQueryOptions = () =>
  queryOptions({
    queryKey: ["github", "repos"],
    queryFn: () => getGithubReposServerFn(),
    staleTime: 60 * 60 * 1000,
  });
