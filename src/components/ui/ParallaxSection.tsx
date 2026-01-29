"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, ReactNode } from "react";

interface ParallaxSectionProps {
    children: ReactNode;
    offset?: number;
    className?: string;
}

export default function ParallaxSection({
    children,
    offset = 50,
    className = ""
}: ParallaxSectionProps) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const springConfig = { stiffness: 300, damping: 30, bounce: 0 };
    const smoothY = useSpring(useTransform(scrollYProgress, [0, 1], [offset, -offset]), springConfig);

    return (
        <div ref={ref} className={`relative overflow-hidden ${className}`}>
            <motion.div style={{ y: smoothY }}>
                {children}
            </motion.div>
        </div>
    );
}
