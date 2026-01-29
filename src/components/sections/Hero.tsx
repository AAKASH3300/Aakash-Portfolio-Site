"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, ArrowDown } from "lucide-react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import RotatingSpecialties from "@/components/ui/RotatingSpecialties";

export default function Hero() {
    // const [text, setText] = useState(""); // Removed
    // const fullText = personalData.title; // Removed

    return (
        <section
            id="home"
            className="relative h-screen flex items-center justify-center overflow-hidden bg-background bg-grid-pattern-light dark:bg-grid-pattern"
        >
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-background to-purple-900/20 animate-gradient-xy pointer-events-none" />

            {/* Glow Effects */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-foreground">
                        Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">{personalData.name}</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <RotatingSpecialties />

                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8 font-light italic">
                        "{personalData.tagline}"
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                >
                    <Link
                        href="#projects"
                        className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/25"
                    >
                        View My Work
                    </Link>
                    <Link
                        href="#contact"
                        className="px-8 py-3 bg-surface border border-gray-700 text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
                    >
                        Contact Me
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex justify-center gap-6"
                >
                    <a href={personalData.social.github} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-primary hover:scale-110 transition-all duration-300">
                        <Github size={24} />
                    </a>
                    <a href={personalData.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-primary hover:scale-110 transition-all duration-300">
                        <Linkedin size={24} />
                    </a>
                    <a href={personalData.social.twitter} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-primary hover:scale-110 transition-all duration-300">
                        <Twitter size={24} />
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ArrowDown className="text-gray-500" size={24} />
                </motion.div>
            </motion.div>
        </section>
    );
}
