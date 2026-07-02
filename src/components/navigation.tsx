import { Link } from "@tanstack/react-router";
import { MotionConfig, motion } from "framer-motion";
import { FolderGit2, Github, House, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
	{ href: "/", label: "Home", icon: House },
	{ href: "/projects", label: "Projects", icon: FolderGit2 },
	{ href: "/repositories", label: "Repositories", icon: Github },
	{ href: "/contact", label: "Contact", icon: Mail },
];

export default function Navigation() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<MotionConfig reducedMotion="user">
			<motion.nav
				initial={{ y: -64, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.5, ease: "easeOut" }}
				className="fixed top-0 right-0 left-0 z-50 h-16 border-foreground/10 border-b bg-background/80 backdrop-blur-md"
			>
				<div className="container mx-auto px-6 md:px-12">
					<div className="flex h-16 items-center justify-between">
						<Link to="/" aria-label="Home" className="flex items-center gap-3">
							<span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground bg-background font-serif text-foreground text-xl shadow-[3px_3px_0_0] shadow-foreground/70">
								L
							</span>
							<span className="font-serif text-foreground text-lg tracking-wide">Macedo</span>
						</Link>

						<div className="hidden items-center gap-1 md:flex">
							{navItems.map((item, index) => {
								const Icon = item.icon;
								return (
									<motion.div
										key={item.href}
										initial={{ y: -12, opacity: 0 }}
										animate={{ y: 0, opacity: 1 }}
										transition={{ duration: 0.35, delay: 0.15 + index * 0.07, ease: "easeOut" }}
									>
										<Link
											to={item.href}
											activeProps={{ "data-active": "true" }}
											activeOptions={{ exact: item.href === "/" }}
											className="group flex items-center rounded-full px-3 py-2 font-medium text-muted-foreground text-sm transition-colors hover:bg-accent hover:text-foreground data-[active=true]:bg-accent data-[active=true]:text-foreground"
										>
											<Icon className="h-4 w-4 shrink-0" />
											<span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover:grid-cols-[1fr] group-data-[active=true]:grid-cols-[1fr]">
												<span className="overflow-hidden whitespace-nowrap">
													<span className="pl-2">{item.label}</span>
												</span>
											</span>
										</Link>
									</motion.div>
								);
							})}
						</div>

						<button
							type="button"
							onClick={() => setIsOpen(!isOpen)}
							className="p-2 text-foreground md:hidden"
							aria-label="Toggle menu"
							aria-expanded={isOpen}
						>
							{isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
						</button>
					</div>

					{isOpen && (
						<div className="border-foreground/10 border-t bg-background py-4 md:hidden">
							{navItems.map((item) => {
								const Icon = item.icon;
								return (
									<Link
										key={item.href}
										to={item.href}
										onClick={() => setIsOpen(false)}
										className="flex w-full items-center gap-3 px-4 py-2 text-left font-medium text-muted-foreground text-sm transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
									>
										<Icon className="h-4 w-4" />
										{item.label}
									</Link>
								);
							})}
						</div>
					)}
				</div>
			</motion.nav>
		</MotionConfig>
	);
}
