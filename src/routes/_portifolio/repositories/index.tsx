import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { NAMES } from "@/constants/names";
import { githubReposQueryOptions } from "@/lib/github/query";

export const Route = createFileRoute("/_portifolio/repositories/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Lucas Macedo - GitHub Repositories" },
			{ name: "description", content: "GitHub repositories by Lucas Macedo." },
		],
	}),
});

function RouteComponent() {
	const { data: repos = [], isLoading } = useQuery(githubReposQueryOptions());

	return (
		<section className="min-h-screen py-16">
			<div className="container mx-auto px-12">
				<h2 className="mb-12 text-4xl font-bold">GitHub Repositories</h2>
				{isLoading && (
					<p className="text-muted-foreground">Loading repositories...</p>
				)}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{repos.map((repo) => (
						<Card.Root
							key={repo.id}
							className="group bg-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
						>
							<Card.Header>
								<div className="flex items-start justify-between">
									<div className="flex-1">
										<Card.Title className="text-lg font-semibold transition-colors group-hover:text-black/70">
											{NAMES[repo.name] ?? repo.displayName}
										</Card.Title>
										<Card.Description className="text-muted-foreground mt-2 line-clamp-3 text-sm">
											{repo.description || "No description available"}
										</Card.Description>
									</div>
								</div>
							</Card.Header>
							<Card.Content>
								<div className="mb-4 flex items-center justify-between">
									<div className="text-muted-foreground flex items-center gap-4 text-sm">
										<div className="flex items-center gap-1">
											<Star className="h-4 w-4" />
											<span>{repo.stargazersCount}</span>
										</div>
										<div className="flex items-center gap-1">
											<GitFork className="h-4 w-4" />
											<span>{repo.forksCount}</span>
										</div>
									</div>
									{repo.language && (
										<Badge variant="secondary" className="text-xs">
											{repo.language}
										</Badge>
									)}
								</div>
								<div className="flex gap-2">
									<a
										href={repo.htmlUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex h-8 flex-1 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground shadow-xs transition hover:bg-primary/90"
									>
										<ExternalLink className="mr-2 h-4 w-4" />
										View Code
									</a>
									{repo.homepageUrl && (
										<a
											href={repo.homepageUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex h-8 items-center justify-center rounded-md border bg-background px-3 text-xs shadow-xs transition hover:bg-accent hover:text-accent-foreground"
										>
											<ExternalLink className="h-4 w-4" />
										</a>
									)}
								</div>
							</Card.Content>
						</Card.Root>
					))}
				</div>
			</div>
		</section>
	);
}
