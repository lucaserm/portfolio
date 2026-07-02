/// <reference types="vite/client" />

import { QueryClientProvider } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { queryClient } from "@/lib/tanstack-query/client";
import { ToastProvider } from "@/modules/notification/components/toast-provider";
import { ThemeProvider } from "@/modules/theme/context/theme-provider";
import type { RouteContext } from "@/types/tanstack-router";
import appCss from "../styles/global.css?url";

export const Route = createRootRouteWithContext<RouteContext>()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Lucas Macedo - Full-Stack Developer Portfolio" },
			{
				name: "description",
				content: "Portfolio of Lucas Macedo - Full-Stack Developer specializing in Java, Go, Next.js, and modern web technologies.",
			},
			{
				name: "keywords",
				content: "developer, portfolio, react, nextjs, typescript, full-stack",
			},
			{ name: "author", content: "Lucas Macedo" },
			{ property: "og:type", content: "website" },
			{ property: "og:locale", content: "en_US" },
			{ property: "og:title", content: "Lucas Macedo - Full-Stack Developer Portfolio" },
			{
				property: "og:description",
				content: "Portfolio showcasing projects and expertise in modern web development.",
			},
			{ property: "og:site_name", content: "Lucas Macedo Portfolio" },
			{ property: "og:image", content: "/og.png" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: "Lucas Macedo - Full-Stack Developer Portfolio" },
			{
				name: "twitter:description",
				content: "Portfolio showcasing projects and expertise in modern web development.",
			},
			{ name: "twitter:creator", content: "@meninodeinfo" },
			{ name: "robots", content: "index, follow" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.png" },
		],
	}),
	component: RootComponent,
});

function RootComponent() {
	return (
		<RootDocument>
			<QueryClientProvider client={queryClient}>
				<ThemeProvider>
					<ToastProvider>
						<div className="w-full">
							<main className="flex w-full flex-col items-center">
								<Outlet />
							</main>
						</div>
					</ToastProvider>
				</ThemeProvider>
			</QueryClientProvider>
		</RootDocument>
	);
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
	return (
		<html lang="en-US">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
