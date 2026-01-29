"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

const ITEMS = [
    "Full-Stack Developer",
    "React & Next.js Expert",
    "UI/UX Enthusiast",
    "Backend Architect",
    "Open Source Contributor",
];

export default function RotatingSpecialties() {
    const [index, setIndex] = React.useState(0);
    const [direction, setDirection] = React.useState<1 | -1>(1);

    React.useEffect(() => {
        const id = setInterval(() => {
            setDirection(1);
            setIndex((i) => (i + 1) % ITEMS.length);
        }, 2500);
        return () => clearInterval(id);
    }, []);

    return (
        <div aria-live="polite" className="mb-6 text-xl md:text-2xl text-gray-400 font-light flex items-center justify-center gap-2">
            <span className="opacity-80">I am a </span>
            <span className="inline-flex min-w-[280px] justify-start relative h-[1.5em] overflow-hidden">
                <AnimatePresence initial={false} mode="wait" custom={direction}>
                    <motion.span
                        key={index}
                        custom={direction}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="absolute left-0 font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent whitespace-nowrap"
                    >
                        {ITEMS[index]}
                    </motion.span>
                </AnimatePresence>
            </span>
        </div>
    );
}
