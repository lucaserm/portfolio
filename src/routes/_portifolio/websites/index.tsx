import { createFileRoute } from "@tanstack/react-router";
import LiveWebsites from "@/components/live-website";

export const Route = createFileRoute("/_portifolio/websites/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Lucas | Live Websites" },
			{
				name: "description",
				content: "Explore my live websites and web projects.",
			},
		],
	}),
});

function RouteComponent() {
	return (
		<section className="min-h-screen py-16">
			<div className="container mx-auto max-w-5xl px-12">
				<h2 className="mb-12 text-4xl font-bold">Live Websites</h2>
				<LiveWebsites />
			</div>
		</section>
	);
}
