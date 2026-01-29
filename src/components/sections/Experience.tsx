"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { experienceData } from "@/data/experience";

export default function Experience() {
    return (
        <section id="experience" className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-4">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent inline-block mb-4">
                        Work Experience
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
                </motion.div>

                <div className="relative max-w-3xl mx-auto">
                    {/* Vertical Rail */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-800" />

                    {/* Experience Items */}
                    <div className="space-y-12">
                        {experienceData.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-12"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-[10px] top-6 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10" />

                                {/* Content Card */}
                                <div className="p-6 rounded-2xl border border-gray-800 bg-surface/30 hover:bg-surface/50 transition-colors backdrop-blur-sm">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.position}</h3>
                                            <div className="flex items-center gap-2 text-primary mt-1">
                                                <Briefcase size={16} />
                                                <span className="font-medium">{exp.company}</span>
                                            </div>
                                        </div>
                                        <span className="self-start sm:self-center flex items-center gap-1 text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                                            <Calendar size={12} />
                                            {exp.startDate} - {exp.endDate}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 dark:text-gray-300 mb-6 font-light leading-relaxed">
                                        {exp.description}
                                    </p>

                                    <ul className="space-y-2 mb-6">
                                        {exp.achievements.map((achievement, i) => (
                                            <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                                <span className="text-primary mt-1.5 min-w-[4px] h-[4px] rounded-full bg-primary" />
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-800/50">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-0.5 text-xs rounded-md bg-background border border-gray-700 text-gray-400 font-mono"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
