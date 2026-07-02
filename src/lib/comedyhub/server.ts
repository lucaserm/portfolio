import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ComedyHubMetricsSchema = z.object({
	data: z.object({
		totals: z.object({
			totalUsers: z.number(),
			totalPosts: z.number(),
			totalComments: z.number(),
			totalLikes: z.number(),
			totalViews: z.number(),
		}),
	}),
});

export type ComedyHubTotals = z.infer<typeof ComedyHubMetricsSchema>["data"]["totals"];

export const getComedyHubMetricsServerFn = createServerFn({ method: "GET" }).handler(async (): Promise<ComedyHubTotals | null> => {
	try {
		const response = await fetch("https://api.thecomedyhub.com.br/api/v2/metrics/json");
		if (!response.ok) return null;

		return ComedyHubMetricsSchema.parse(await response.json()).data.totals;
	} catch {
		return null;
	}
});
