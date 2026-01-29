"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/data/skills";
import {
    Code2, Database, Globe, Server, Terminal, Cpu, Layout,
    Layers, Box, GitBranch, Cloud, Settings
} from "lucide-react";

// Map icons roughly to skills (since generic icons are used)
const iconMap: Record<string, any> = {
    "java": Code2,
    "spring": Server,
    "hibernate": Database,
    "kafka": Activity,
    "graphql": Globe,
    "react": Layout,
    "nextjs": Layers, // distinct from Layout if possible, or just same
    "astro": Box,
    "js": Terminal,
    "redux": GitBranch, // flow
    "postgres": Database,
    "mysql": Database,
    "mongodb": Database, // leaf? using generic DB for now
    "docker": Cloud, // container
    "maven": Settings,
    "git": GitBranch,
    "jira": Layout
};

// Fallback icon
import { Activity } from "lucide-react";

export default function TechMarquee() {
    // Duplicate list to ensure seamless loop
    const skills = [...skillsData, ...skillsData];

    return (
        <div className="relative flex overflow-hidden py-10 bg-surface/30 border-y border-gray-800">
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

            <motion.div
                className="flex gap-12 items-center whitespace-nowrap"
                animate={{ x: [0, -1000] }} // Adjust value based on width
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 30, // Adjust speed
                }}
            >
                {skills.map((skill, index) => {
                    const Icon = iconMap[skill.icon] || Activity;
                    return (
                        <div key={`${skill.name}-${index}`} className="flex flex-col items-center gap-2 text-gray-400 min-w-[100px]">
                            <Icon size={40} className="text-primary opacity-80 hover:opacity-100 transition-opacity" />
                            <span className="text-sm font-medium">{skill.name}</span>
                        </div>
                    );
                })}
            </motion.div>
        </div>
    );
}
