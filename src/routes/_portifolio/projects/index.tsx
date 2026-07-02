import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Smartphone } from "lucide-react";
import LiveWebsites from "@/components/live-website";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const projects = [
	{
		title: "ComedyHub App",
		description: "A social media application built with React Native. Features include account management, posts, comments and chat.",
		link: "https://play.google.com/store/apps/details?id=br.com.thecomedyhub&hl=pt_BR",
		technologies: ["React Native", "TypeScript"],
		type: "Mobile App",
		icon: Smartphone,
	},
];

export const Route = createFileRoute("/_portifolio/projects/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Lucas | Projects" },
			{
				name: "description",
				content: "Explore my live websites, web projects, and mobile applications.",
			},
		],
	}),
});

function RouteComponent() {
	return (
		<section className="min-h-screen py-16">
			<div className="container mx-auto max-w-5xl px-12">
				<h2 className="mb-12 font-bold text-4xl">Projects</h2>

				<h3 className="mb-6 font-semibold text-2xl">Live Websites</h3>
				<LiveWebsites />

				<h3 className="mt-16 mb-6 font-semibold text-2xl">Other Projects</h3>
				<div className="grid gap-6 md:grid-cols-2">
					{projects.map((project) => {
						const IconComponent = project.icon;
						return (
							<Card.Root key={project.title} className="group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
								<Card.Header className="w-full px-6">
									<div className="flex items-start">
										<div className="mr-2 hidden rounded-lg bg-blue-100 p-3 transition-colors group-hover:bg-blue-200 md:flex dark:bg-blue-900/30 dark:group-hover:bg-blue-900/50">
											<IconComponent className="h-6 w-6 text-blue-600 dark:text-blue-400" />
										</div>
										<div className="flex-1">
											<div className="mb-2 flex items-center gap-2">
												<Card.Title className="font-semibold text-lg">{project.title}</Card.Title>
												<Badge variant="secondary" className="text-xs">
													{project.type}
												</Badge>
											</div>
											<Card.Description className="text-wrap">{project.description}</Card.Description>
										</div>
									</div>
								</Card.Header>

								<Card.Content className="mt-auto">
									<div className="mb-4 flex flex-wrap gap-2">
										{project.technologies.map((tech) => (
											<Badge key={tech} variant="outline" className="text-xs">
												{tech}
											</Badge>
										))}
									</div>

									<a
										href={project.link}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm shadow-xs transition hover:bg-primary/90"
									>
										<ExternalLink className="mr-2 h-4 w-4" />
										View Project
									</a>
								</Card.Content>
							</Card.Root>
						);
					})}
				</div>
			</div>
		</section>
	);
}
