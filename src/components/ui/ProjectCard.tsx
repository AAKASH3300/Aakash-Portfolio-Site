"use client";

import { Project } from "@/types/project";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import React, { useRef } from "react";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ clientX, clientY }: React.MouseEvent<HTMLDivElement>) {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const xPos = clientX - rect.left - rect.width / 2;
        const yPos = clientY - rect.top - rect.height / 2;

        x.set(xPos);
        y.set(yPos);
    }

    function onMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
    const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-surface rounded-xl overflow-hidden border border-gray-800 hover:border-primary/50 transition-colors shadow-xl"
        >
            {/* 3D Content Container */}
            <div style={{ transform: "translateZ(50px)" }} className="h-full flex flex-col">

                {/* Image Placeholder */}
                <div className="relative h-48 w-full bg-gradient-to-br from-gray-700 to-gray-800 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500 group-hover:scale-105 transition-transform duration-500">
                        [Project Image: {project.title}]
                    </div>

                    {/* Overlay with links */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-white text-gray-900 rounded-full hover:bg-primary hover:text-white transition-colors"
                                title="View Demo"
                            >
                                <ExternalLink size={20} />
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-white text-gray-900 rounded-full hover:bg-primary hover:text-white transition-colors"
                                title="View Code"
                            >
                                <Github size={20} />
                            </a>
                        )}
                    </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-medium text-accent uppercase tracking-wider">
                            {project.category}
                        </span>
                        {project.featured && (
                            <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded">Featured</span>
                        )}
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                    </h3>

                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-2 py-1 text-xs bg-background rounded border border-gray-700 text-gray-400"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
