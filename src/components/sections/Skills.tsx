"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/data/skills";
import { Skill } from "@/types/skill";
import TechMarquee from "@/components/ui/TechMarquee";

const categories = ["Frontend", "Backend", "Database", "DevOps & Cloud", "Tools"];

export default function Skills() {
    const getSkillsByCategory = (category: string) => {
        return skillsData.filter((skill) => skill.category === category);
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-4">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent inline-block mb-4">
                        Technical Skills
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
                </motion.div>

                {/* Tech Stack Marquee */}
                <div className="mb-16">
                    <TechMarquee />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category, index) => {
                        const skills = getSkillsByCategory(category);

                        return (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="bg-surface/30 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-colors"
                            >
                                <h3 className="text-xl font-bold mb-6 text-primary flex items-center gap-2">
                                    {category}
                                </h3>

                                <motion.div
                                    variants={container}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-1 gap-4"
                                >
                                    {skills.map((skill) => (
                                        <motion.div
                                            key={skill.name}
                                            variants={item}
                                            className="group flex items-center gap-4 p-3 rounded-lg bg-background hover:bg-surface border border-gray-800 hover:border-primary/50 transition-all duration-300"
                                        >
                                            {/* Icon Placeholder */}
                                            <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center text-xs font-bold text-gray-400 group-hover:text-white group-hover:bg-primary transition-colors">
                                                {skill.icon.slice(0, 2).toUpperCase()}
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-primary dark:group-hover:text-white transition-colors">
                                                        {skill.name}
                                                    </h4>
                                                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${skill.proficiency === 'Expert'
                                                        ? 'border-green-500/50 text-green-400 bg-green-500/10'
                                                        : skill.proficiency === 'Advanced'
                                                            ? 'border-primary/50 text-primary bg-primary/10'
                                                            : 'border-yellow-500/50 text-yellow-400 bg-yellow-500/10'
                                                        }`}>
                                                        {skill.proficiency}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
                                                    {skill.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
