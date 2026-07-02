import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { Image } from "@/components/misc/image";
import { Badge } from "@/components/ui/badge";
import { comedyHubMetricsQueryOptions } from "@/lib/comedyhub/query";

const experience = [
	{
		role: "Fullstack Software Engineer",
		company: "Zap Tech",
		location: "Remote — California, USA",
		period: "Mar 2026 – May 2026",
		summary:
			"Built TableConnect, a venue discovery and dining platform approaching public launch — Rust backend services focused on performance and scalability, cross-platform mobile features with React Native, and React + Vite frontends.",
		technologies: ["Rust", "React", "React Native", "Vite", "TypeScript", "PostgreSQL", "Docker", "CI/CD"],
	},
	{
		role: "Fullstack Software Engineer",
		company: "AZ Tecnologia em Gestão",
		location: "Campo Grande, Brazil",
		period: "Jun 2023 – May 2026",
		summary:
			"Developed and maintained enterprise applications for public sector institutions (ePAT, SGPL, Controle Veicular), building Java and Spring Boot services, AngularJS frontends, and migrating business processes off legacy systems.",
		technologies: ["Java", "Spring Boot", "AngularJS", "PostgreSQL", "Docker", "Python", "CI/CD"],
	},
];

// ponytail: resume numbers as fallback when the metrics API is unreachable
const fallbackTotals = {
	totalUsers: 9000,
	totalPosts: 77000,
	totalComments: 154000,
	totalLikes: 1300000,
	totalViews: 9000000,
};

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

const sectionReveal = {
	initial: { y: 24, opacity: 0 },
	whileInView: { y: 0, opacity: 1 },
	viewport: { once: true, margin: "-60px" },
	transition: { duration: 0.5, ease: "easeOut" },
} as const;

export const Route = createFileRoute("/_portifolio/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Lucas Macedo - Full-Stack Developer Portfolio" },
			{
				name: "description",
				content: "Portfolio of Lucas Macedo - Full-Stack Developer specializing in Java, Go, Next.js, and modern web technologies.",
			},
		],
	}),
});

function RouteComponent() {
	const { data: liveTotals } = useQuery(comedyHubMetricsQueryOptions());
	const totals = liveTotals ?? fallbackTotals;
	const comedyHubStats = [
		{ value: compact.format(totals.totalUsers), label: "users" },
		{ value: compact.format(totals.totalPosts), label: "posts" },
		{ value: compact.format(totals.totalComments), label: "comments" },
		{ value: compact.format(totals.totalLikes), label: "likes" },
		{ value: compact.format(totals.totalViews), label: "content views" },
	];

	return (
		<div className="flex w-full flex-col gap-24 pb-24">
			<header className="flex min-h-[85vh] w-full items-center justify-center">
				<motion.div
					initial={{ y: 24, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
					className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-5 md:gap-3 md:px-4"
				>
					<div className="order-2 md:order-1 md:col-span-3">
						<div className="mb-1 flex flex-wrap gap-2">
							<Badge variant="outline">
								<MapPin className="h-4 w-4" /> London, UK
							</Badge>
							<Badge variant="outline">
								<Briefcase className="h-4 w-4" /> Full-Stack Developer
							</Badge>
						</div>
						<h1 className="mb-6 font-bold text-5xl md:text-7xl">Lucas Macedo</h1>
						<p className="mb-8 text-xl leading-relaxed md:text-2xl">Full-Stack Developer</p>
						<p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
							Passionate about creating beautiful, functional web applications with modern technologies. Specialized in Java, Go, Next.js,
							and TypeScript with a focus on user experience and performance.
						</p>
					</div>
					<div className="order-1 md:order-2 md:col-span-2">
						<div className="mx-auto mb-3 h-48 w-48 rounded-full border-4 border-white shadow-2xl">
							<Image
								src="/photo.png"
								alt="Profile Photo"
								width={360}
								height={360}
								className="h-full w-full rounded-full object-cover"
								loading="eager"
							/>
						</div>

						<div className="flex justify-center gap-4">
							<a
								href="https://github.com/lucaserm"
								className="rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
								aria-label="GitHub"
							>
								<Github className="h-5 w-5" />
							</a>
							<a
								href="https://linkedin.com/in/lucaserm"
								className="rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
								aria-label="LinkedIn"
							>
								<Linkedin className="h-5 w-5" />
							</a>
							<a
								href="mailto:REMOVED"
								className="rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
								aria-label="Email"
							>
								<Mail className="h-5 w-5" />
							</a>
						</div>
					</div>
				</motion.div>
			</header>

			<motion.section {...sectionReveal} className="mx-auto w-full max-w-5xl px-6 md:px-4">
				<h2 className="mb-10 font-bold text-3xl md:text-4xl">Experience</h2>
				<div className="space-y-10 border-foreground/10 border-l-2 pl-6 md:pl-8">
					{experience.map((job) => (
						<article key={job.company} className="relative">
							<span className="absolute top-2 -left-[31px] h-3 w-3 rounded-full bg-primary md:-left-[39px]" />
							<div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<h3 className="font-semibold text-xl">{job.role}</h3>
								<span className="text-muted-foreground text-sm">
									{job.company} · {job.location}
								</span>
							</div>
							<p className="mb-3 text-muted-foreground text-sm">{job.period}</p>
							<p className="mb-4 max-w-3xl text-muted-foreground leading-relaxed">{job.summary}</p>
							<div className="flex flex-wrap gap-2">
								{job.technologies.map((tech) => (
									<Badge key={tech} variant="outline" className="text-muted-foreground text-xs">
										{tech}
									</Badge>
								))}
							</div>
						</article>
					))}
				</div>
			</motion.section>

			<motion.section {...sectionReveal} className="mx-auto w-full max-w-5xl px-6 md:px-4">
				<p className="mb-2 font-medium text-primary text-sm uppercase tracking-wider">Featured project</p>
				<h2 className="mb-4 font-bold text-3xl md:text-4xl">ComedyHub</h2>
				<p className="mb-10 max-w-3xl text-muted-foreground leading-relaxed">
					A social media platform architected and built from the ground up — backend architecture, APIs, authentication, and real-time chat.
					Later migrated internal services from Java to TypeScript for faster feature development.
				</p>
				<div className="mb-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-5">
					{comedyHubStats.map((stat) => (
						<div key={stat.label}>
							<p className="font-bold text-4xl md:text-5xl">{stat.value}</p>
							<p className="mt-1 text-muted-foreground text-sm">{stat.label}</p>
						</div>
					))}
				</div>
				<a
					href="https://thecomedyhub.com.br"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-1 font-medium text-primary transition-colors hover:text-primary/80"
				>
					Visit ComedyHub
					<ArrowUpRight className="h-4 w-4" />
				</a>
			</motion.section>

			<motion.section {...sectionReveal} className="mx-auto w-full max-w-5xl px-6 md:px-4">
				<h2 className="mb-10 font-bold text-3xl md:text-4xl">Education</h2>
				<div className="flex flex-col gap-8">
					<div className="flex items-start gap-4">
						<div className="rounded-lg border border-foreground/10 p-3">
							<GraduationCap className="h-6 w-6 text-primary" />
						</div>
						<div>
							<h3 className="font-semibold text-xl">Instituto Federal do Mato Grosso do Sul</h3>
							<p className="text-muted-foreground">Technician in Information Technology</p>
							<p className="text-muted-foreground text-sm">2020 – 2023</p>
						</div>
					</div>
					<div className="flex items-start gap-4">
						<div className="rounded-lg border border-foreground/10 p-3">
							<GraduationCap className="h-6 w-6 text-primary" />
						</div>
						<div>
							<h3 className="font-semibold text-xl">Universidade Federal do Mato Grosso do Sul</h3>
							<p className="text-muted-foreground">Information Technology</p>
							<p className="text-muted-foreground text-sm">2024 – 2026</p>
						</div>
					</div>
				</div>
			</motion.section>

			<motion.section {...sectionReveal} className="mx-auto w-full max-w-5xl px-6 md:px-4">
				<div className="rounded-xl border border-foreground/10 bg-card p-8 text-center md:p-12">
					<h2 className="mb-3 font-bold text-2xl md:text-3xl">Want to see more?</h2>
					<p className="mx-auto mb-6 max-w-xl text-muted-foreground">
						Explore my live websites and open-source work, or get in touch — I'm always interested in new opportunities and collaborations.
					</p>
					<div className="flex flex-wrap justify-center gap-3">
						<Link
							to="/projects"
							className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 font-medium text-primary-foreground text-sm shadow-xs transition hover:bg-primary/90"
						>
							View Projects
						</Link>
						<Link
							to="/contact"
							className="inline-flex h-10 items-center justify-center rounded-md border bg-background px-6 font-medium text-sm shadow-xs transition hover:bg-accent hover:text-accent-foreground"
						>
							Contact Me
						</Link>
					</div>
				</div>
			</motion.section>
		</div>
	);
}
