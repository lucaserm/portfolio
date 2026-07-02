import { queryOptions } from "@tanstack/react-query";
import { getComedyHubMetricsServerFn } from "./server";

export const comedyHubMetricsQueryOptions = () =>
	queryOptions({
		queryKey: ["comedyhub", "metrics"],
		queryFn: () => getComedyHubMetricsServerFn(),
		staleTime: 60 * 60 * 1000,
		meta: {
			method: ["GET"],
			title: "ComedyHub metrics",
			desc: "Fetches live platform totals shown on the homepage.",
			silent: true,
		},
	});
