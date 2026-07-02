import { createFileRoute, redirect } from "@tanstack/react-router";

// ponytail: page merged into /projects; route kept only so old links don't 404
export const Route = createFileRoute("/_portifolio/websites/")({
	beforeLoad: () => {
		throw redirect({ to: "/projects" });
	},
});
