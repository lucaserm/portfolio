import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { NAMES } from "@/constants/names";
import { githubReposQueryOptions } from "@/lib/github/query";

// GitHub's linguist colors for the languages that appear in these repos
const LANGUAGE_COLORS: Record<string, string> = {
	TypeScript: "#3178c6",
	JavaScript: "#f1e05a",
	Java: "#b07219",
	Go: "#00ADD8",
	HTML: "#e34c26",
	CSS: "#663399",
	PHP: "#4F5D95",
	EJS: "#a91e50",
	Rust: "#dea584",
	Python: "#3572A5",
};

export const Route = createFileRoute("/_portifolio/repositories/")({
	component: RouteComponent,
	head: () => ({
		meta: [{ title: "Lucas Macedo - GitHub Repositories" }, { name: "description", content: "GitHub repositories by Lucas Macedo." }],
	}),
});

function RouteComponent() {
	const { data: repos = [], isLoading } = useQuery(githubReposQueryOptions());

	return (
		<section className="min-h-screen py-16">
			<div className="container mx-auto px-12">
				<h2 className="mb-12 font-bold text-4xl">GitHub Repositories</h2>
				{isLoading && <p className="text-muted-foreground">Loading repositories...</p>}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{repos.map((repo, index) => (
						<motion.div
							key={repo.id}
							initial={{ y: 24, opacity: 0 }}
							whileInView={{ y: 0, opacity: 1 }}
							viewport={{ once: true, margin: "-40px" }}
							transition={{ duration: 0.4, ease: "easeOut", delay: (index % 3) * 0.08 }}
							className="h-full"
						>
							<Card.Root className="group h-full bg-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-primary/40">
								<Card.Header>
									<Card.Title className="font-semibold text-lg transition-colors group-hover:text-primary">
										{NAMES[repo.name] ?? repo.displayName}
									</Card.Title>
									<Card.Description className="mt-2 line-clamp-3 text-muted-foreground text-sm">
										{repo.description || <span className="italic">No description yet</span>}
									</Card.Description>
								</Card.Header>
								<Card.Content className="mt-auto">
									<div className="mb-4 flex items-center justify-between">
										<div className="flex items-center gap-4 text-muted-foreground text-sm">
											<div className="flex items-center gap-1" title="Stars">
												<Star className="h-4 w-4" />
												<span>{repo.stargazersCount}</span>
											</div>
											<div className="flex items-center gap-1" title="Forks">
												<GitFork className="h-4 w-4" />
												<span>{repo.forksCount}</span>
											</div>
										</div>
										{repo.language && (
											<Badge variant="secondary" className="gap-1.5 text-xs">
												<span
													aria-hidden
													className="h-2.5 w-2.5 rounded-full"
													style={{ backgroundColor: LANGUAGE_COLORS[repo.language] ?? "#8b949e" }}
												/>
												{repo.language}
											</Badge>
										)}
									</div>
									<div className="flex gap-2">
										<a
											href={repo.htmlUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex h-8 flex-1 items-center justify-center rounded-md bg-primary px-3 font-medium text-primary-foreground text-xs shadow-xs transition hover:bg-primary/90"
										>
											<ExternalLink className="mr-2 h-4 w-4" />
											View Code
										</a>
										{repo.homepageUrl && (
											<a
												href={repo.homepageUrl}
												target="_blank"
												rel="noopener noreferrer"
												aria-label="Visit website"
												className="inline-flex h-8 items-center justify-center rounded-md border bg-background px-3 text-xs shadow-xs transition hover:bg-accent hover:text-accent-foreground"
											>
												<ExternalLink className="h-4 w-4" />
											</a>
										)}
									</div>
								</Card.Content>
							</Card.Root>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
