import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Image } from "@/components/misc/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { domain } from "@/constants/projects";

type WebsiteType = {
	name: string;
	description: string;
	url: URL;
	image: URL | string;
	technologies: string[];
	status: "Live" | "Offline";
};

const websites: WebsiteType[] = [
	{
		name: "ComedyHub",
		description:
			"A social media platform focused on humor and entertainment, featuring user-generated content, moderation tools, and interactive engagement.",
		url: new URL("https://thecomedyhub.com.br"),
		image: "/websites/chub.png",
		technologies: ["Java", "Spring", "PostgreSQL", "Docker"],
		status: "Live",
	},
	{
		name: "ProxyIT",
		description: "A multi-tenant API gateway for the APIs you depend on.",
		url: new URL(`https://proxyit.${domain}`),
		image: "/websites/proxyit.png",
		technologies: ["Go", "Vite", "PostgreSQL", "Docker", "Redis"],
		status: "Live",
	},
	{
		name: "Bewear",
		description:
			"A clothes e-commerce platform with a focus on sustainability and ethical fashion, offering a curated selection of eco-friendly clothing and accessories.",
		url: new URL(`https://bewear.${domain}`),
		image: "/websites/bewear.png",
		technologies: ["NextJS", "Typescript", "Tailwind", "Drizzle"],
		status: "Live",
	},
	{
		name: "BarberPro",
		description: "A barber shop management system with appointment scheduling, customer management, and inventory tracking features.",
		url: new URL(`https://barber.${domain}`),
		image: "/websites/barber-pro.png",
		technologies: ["NextJS", "Typescript", "Tailwind", "Drizzle"],
		status: "Live",
	},
	{
		name: "ComedyHub News Blog",
		description: "A blog for posting updates and announcements related to the ComedyHub platform. Last updated in February.",
		url: new URL(`https://comedyblog.${domain}/blog`),
		image: "/websites/chub-blog.png",
		technologies: ["React", "TypeScript", "Docusaurus"],
		status: "Live",
	},
	{
		name: "Personal Tech Blog",
		description: "A personal blog for sharing articles, notes, and ideas. Last updated in February.",
		url: new URL(`https://blog.${domain}/docs`),
		image: "/websites/personal-blog.png",
		technologies: ["React", "TypeScript", "Docusaurus"],
		status: "Live",
	},
	{
		name: "Market Data Dashboard",
		description: "A financial dashboard for viewing real-time price data of assets listed on Brazilian and U.S. stock markets.",
		url: new URL(`https://finance.${domain}`),
		image: "/websites/finance.png",
		technologies: ["React", "Next.js"],
		status: "Live",
	},
	{
		name: "Pomodoro Timer",
		description: "A simple and clean Pomodoro timer app to boost productivity with customizable work and break intervals.",
		url: new URL(`https://pomodoro.${domain}`),
		image: "/websites/pomodoro.png",
		technologies: ["React", "TypeScript"],
		status: "Live",
	},
];

export default function LiveWebsites() {
	return (
		<div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3">
			{websites.map((website, index) => (
				<motion.div
					key={website.name}
					initial={{ y: 24, opacity: 0 }}
					whileInView={{ y: 0, opacity: 1 }}
					viewport={{ once: true, margin: "-40px" }}
					transition={{ duration: 0.4, ease: "easeOut", delay: (index % 3) * 0.08 }}
					className="h-full"
				>
					<Card.Root className="group h-full overflow-hidden bg-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
						<a
							href={website.url.toString()}
							target="_blank"
							rel="noopener noreferrer"
							tabIndex={-1}
							className="relative block overflow-hidden"
						>
							<Image
								src={typeof website.image === "string" ? website.image : website.image.toString()}
								alt={`${website.name} screenshot`}
								width={400}
								height={200}
								className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
							/>
							<div className="absolute top-4 right-4">
								<Badge className={`${website.status === "Live" ? "bg-green-500" : "bg-red-500"} text-secondary`}>
									<span className="relative mr-1.5 flex h-2 w-2">
										{website.status === "Live" && (
											<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/80" />
										)}
										<span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
									</span>
									{website.status}
								</Badge>
							</div>
						</a>

						<Card.Header>
							<Card.Title className="font-semibold text-xl transition-colors group-hover:text-primary">{website.name}</Card.Title>
							<Card.Description className="line-clamp-3 text-muted-foreground">{website.description}</Card.Description>
						</Card.Header>

						<Card.Content className="mt-auto">
							<div className="mb-4 flex flex-wrap gap-2">
								{website.technologies.map((tech) => (
									<Badge key={tech} variant="outline" className="text-muted-foreground text-xs">
										{tech}
									</Badge>
								))}
							</div>

							<a
								href={website.url.toString()}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm shadow-xs transition hover:bg-primary/90"
							>
								<ExternalLink className="mr-2 h-4 w-4" />
								Visit Website
							</a>
						</Card.Content>
					</Card.Root>
				</motion.div>
			))}
		</div>
	);
}
