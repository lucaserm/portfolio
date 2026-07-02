import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useId } from "react";

export default function Footer() {
	const contactId = useId();

	return (
		<footer id={contactId} className="border-foreground/10 border-t bg-background py-16 text-foreground">
			<div className="container mx-auto px-4">
				<div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
					<div>
						<h3 className="mb-4 font-bold text-2xl">Let&apos;s Connect</h3>
						<p className="mb-6">
							I&apos;m always interested in new opportunities and collaborations. Feel free to reach out if you&apos;d like to work
							together!
						</p>
					</div>

					<div>
						<h4 className="mb-4 font-semibold text-lg">Contact Info</h4>
						<div className="space-y-3">
							<div className="flex items-center gap-3">
								<Mail className="h-4 w-4" />
								<a href="mailto:REMOVED" className="transition-colors hover:text-muted-foreground">
									REMOVED
								</a>
							</div>
							<div className="flex items-center gap-3">
								<Phone className="h-4 w-4" />
								<a href="tel:REMOVED" className="transition-colors hover:text-muted-foreground">
									+44 0748 0039759
								</a>
							</div>
							<div className="flex items-center gap-3">
								<MapPin className="h-4 w-4" />
								<span>London, UK</span>
							</div>
						</div>
					</div>

					<div>
						<h4 className="mb-4 font-semibold text-lg">Quick Links</h4>
						<div className="space-y-2">
							<Link to="/projects" className="block transition-colors hover:text-muted-foreground">
								Projects
							</Link>
							<Link to="/repositories" className="block transition-colors hover:text-muted-foreground">
								GitHub Repositories
							</Link>
							<a
								href="lucas-resume-2026.pdf"
								target="_blank"
								download={true}
								className="block transition-colors hover:text-muted-foreground"
								rel="noopener"
							>
								Download Resume
							</a>
						</div>
					</div>
				</div>

				<div className="border-foreground/10 border-t pt-8 text-center text-muted-foreground">
					<p>&copy; {new Date().getFullYear()} Lucas Macedo. All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}
