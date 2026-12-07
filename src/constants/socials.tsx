import { Github, Instagram, Linkedin } from "lucide-react";
import type { Socials } from "@/types/ISocials";

export const socials: Socials[] = [
	{ icon: <Linkedin />, href: "https://linkedin.com/in/lucaserm", label: "LinkedIn", handle: "Lucas Macedo" },
	{ icon: <Instagram />, href: "https://instagram.com/fvckkiaz", label: "Instagram", handle: "@kiaz" },
	{ icon: <Github />, href: "https://github.com/lucaserm", label: "Github", handle: "lucaserm" },
];
