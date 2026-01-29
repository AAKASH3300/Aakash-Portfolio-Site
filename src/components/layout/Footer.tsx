import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { personalData } from "@/data/personal";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-background py-12 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-center space-y-6">

                    {/* Social Links */}
                    <div className="flex space-x-6">
                        <a
                            href={personalData.social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-primary transition-colors"
                            aria-label="GitHub"
                        >
                            <Github size={24} />
                        </a>
                        <a
                            href={personalData.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-primary transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={24} />
                        </a>
                        <a
                            href={personalData.social.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-primary transition-colors"
                            aria-label="Twitter"
                        >
                            <Twitter size={24} />
                        </a>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-wrap justify-center gap-6">
                        <Link href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">About</Link>
                        <Link href="#experience" className="text-sm text-gray-400 hover:text-white transition-colors">Experience</Link>
                        <Link href="#projects" className="text-sm text-gray-400 hover:text-white transition-colors">Projects</Link>
                        <Link href="#skills" className="text-sm text-gray-400 hover:text-white transition-colors">Skills</Link>
                        <Link href="#contact" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</Link>
                    </nav>

                    {/* Copyright & Info */}
                    <div className="text-center space-y-2">
                        <p className="text-gray-500 text-sm">
                            &copy; {currentYear} {personalData.name}. All rights reserved.
                        </p>
                        <p className="text-gray-600 text-xs">
                            Built with Next.js, TypeScript, and Tailwind CSS
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
