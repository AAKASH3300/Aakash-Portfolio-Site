"use client";

import { motion } from "framer-motion";
import { Code2, Server, Terminal } from "lucide-react";
import Image from "next/image";

export default function About() {
    const highlights = [
        { icon: <Code2 size={20} />, text: "5+ Years Experience" },
        { icon: <Server size={20} />, text: "Full-Stack Expert" },
        { icon: <Terminal size={20} />, text: "DevOps Enthusiast" },
    ];

    return (
        <section id="about" className="py-20 md:py-32 bg-surface/30">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row gap-12 md:gap-20 items-start hover:bg-surface/50 transition-colors p-8 rounded-2xl"
                >
                    {/* Left Column: Text Content */}
                    <div className="flex-1 space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent inline-block">
                                About Me
                            </h2>
                            <div className="h-1 w-20 bg-primary rounded-full" />
                        </div>

                        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed font-light text-lg">
                            <p>
                                I am a passionate software engineer with a deep love for building scalable,
                                efficient, and user-friendly applications. With over 5 years of experience
                                in the industry, I have honed my skills across the full web development stack,
                                from crafting intuitive user interfaces to architecting robust backend systems.
                            </p>
                            <p>
                                My journey began with a curiosity for how things work on the internet, which
                                quickly evolved into a career dedicated to solving complex problems through code.
                                I thrive in environments that challenge me to learn new technologies and apply
                                them creatively.
                            </p>
                        </div>

                        {/* Philosophy Quote */}
                        <blockquote className="border-l-4 border-accent pl-6 py-2 italic text-gray-700 dark:text-gray-400 bg-background/50 rounded-r-lg">
                            "Good code is like a good joke: It needs no explanation."
                        </blockquote>

                        {/* Highlights */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 + 0.3 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-background border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium text-blue-700 dark:text-blue-200"
                                >
                                    <span className="text-accent">{item.icon}</span>
                                    {item.text}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Profile Photo & Github Activity */}
                    <div className="w-full md:w-[40%] flex flex-col gap-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex justify-center"
                        >
                            {/* Using a gradient placeholder div instead of an image for now */}
                            <div className="relative w-72 h-72 md:w-80 md:h-80">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[2rem] rotate-6 opacity-30 blur-2xl"></div>
                                <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-[2rem] overflow-hidden flex items-center justify-center group shadow-2xl">
                                    <span className="text-gray-600 text-lg font-mono group-hover:text-primary transition-colors">
                                        [Profile Photo]
                                    </span>

                                    {/* Overlay Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}
