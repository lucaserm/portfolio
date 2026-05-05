import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useEffect } from "react";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import { useMutationTrackPortfolioVisit } from "@/modules/portifolio/analytics/api/track-portfolio-visit";

export const Route = createFileRoute("/_portifolio")({
	component: RouteComponent,
});

function RouteComponent() {
	const { mutate: trackPortfolio } = useMutationTrackPortfolioVisit();

	useEffect(() => {
		const sessionKey = "portfolio-visit-tracked";
		if (window.sessionStorage.getItem(sessionKey) === "1") return;

		const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";

		trackPortfolio({
			path: window.location.pathname,
			referrer: document.referrer || "direct",
			language: navigator.language || "unknown",
			timeZone,
			platform: navigator.platform || "unknown",
			userAgent: navigator.userAgent || "unknown",
		});

		window.sessionStorage.setItem(sessionKey, "1");
	}, [trackPortfolio]);

	return (
		<div className="w-screen overflow-x-hidden">
			<Navigation />
			<main className="mt-16">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
