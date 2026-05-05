import { Mail, Github, Linkedin, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { info } from "@/core/info";

export const Route = createFileRoute("/_portifolio/contact/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Lucas | Contact" },
			{
				name: "description",
				content: "Get in touch with me through email, phone, GitHub, or LinkedIn.",
			},
		],
	}),
});

const contactCards = [
	{
		title: "Email",
		icon: Mail,
		value: info.email,
		href: `mailto:${info.email}`,
		description: "Send me an email",
	},
	{
		title: "Phone",
		icon: Phone,
		value: info.phone,
		href: `tel:${info.phone.replace(/[^\d+]/g, "")}`,
		description: "Call or message me",
	},
	{
		title: "GitHub",
		icon: Github,
		value: "lucaserm",
		href: info.socialMedias.github,
		description: "Check my projects",
	},
	{
		title: "LinkedIn",
		icon: Linkedin,
		value: "lucas-macedo-dev",
		href: info.socialMedias.linkedin,
		description: "Connect on LinkedIn",
	},
];

function RouteComponent() {
	return (
		<section className="min-h-screen py-16">
			<div className="container mx-auto px-4" style={{ maxWidth: "80%" }}>
				<div className="mb-12 text-center">
					<h2 className="mb-4 text-4xl font-bold">Get in Touch</h2>
					<p className="text-lg text-muted-foreground">
						Feel free to reach out through any of these channels
					</p>
				</div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					{contactCards.map((contact) => {
						const IconComponent = contact.icon;
						return (
							<a
								key={contact.title}
								href={contact.href}
								target={contact.href.startsWith("mailto:") || contact.href.startsWith("tel:") ? undefined : "_blank"}
								rel={contact.href.startsWith("mailto:") || contact.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
								className="group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
							>
								<Card.Root className="h-full">
									<Card.Content className="flex h-full flex-col items-center justify-center py-12 text-center">
										<div className="mb-4 rounded-lg bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
											<IconComponent className="h-8 w-8 text-primary" />
										</div>
										<Card.Title className="mb-2 text-xl font-semibold">
											{contact.title}
										</Card.Title>
										<p className="mb-3 text-sm text-muted-foreground">
											{contact.description}
										</p>
										<p className="break-all text-sm font-medium">
											{contact.value}
										</p>
									</Card.Content>
								</Card.Root>
							</a>
						);
					})}
				</div>
			</div>
		</section>
	);
}
