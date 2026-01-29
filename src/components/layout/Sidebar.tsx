"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Home,
    User,
    Briefcase,
    Code,
    Cpu,
    Mail,
    FileText,
    Menu,
    X,
    Github
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import ResumeRequestModal from "@/components/ui/ResumeRequestModal";
import SidebarToggle from "./SidebarToggle";

// Menu Configuration
const menuItems = [
    { id: "home", label: "Home", route: "/", icon: Home },
    { id: "about", label: "About", route: "#about", icon: User },
    { id: "experience", label: "Experience", route: "#experience", icon: Briefcase },
    { id: "projects", label: "Projects", route: "#projects", icon: Code },
    { id: "skills", label: "Skills", route: "#skills", icon: Cpu },
    { id: "contact", label: "Contact", route: "#contact", icon: Mail },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isMobileView, setIsMobileView] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Responsive Check
    useEffect(() => {
        const checkMobile = () => {
            setIsMobileView(window.innerWidth < 1024);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Scroll Spy for Active Section
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.5 }
        );

        document.querySelectorAll("section[id]").forEach((section) => {
            observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    // Hover Handlers (Desktop)
    const handleMouseEnter = useCallback(() => {
        if (isMobileView || isExpanded) return;
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = setTimeout(() => setIsHovered(true), 300);
    }, [isMobileView, isExpanded]);

    const handleMouseLeave = useCallback(() => {
        if (isMobileView || isExpanded) return;
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = setTimeout(() => setIsHovered(false), 300);
    }, [isMobileView, isExpanded]);

    const shouldShowExpanded = isMobileView ? true : isExpanded || isHovered;

    // Render Logic
    return (
        <>
            {/* Mobile Toggle Button (Top Right) - Only Visible on Mobile */}
            {isMobileView && (
                <button
                    onClick={() => setIsMobileOpen(true)}
                    className="fixed top-4 right-4 z-50 p-2 rounded-full bg-surface/80 backdrop-blur-md border border-gray-800 text-primary shadow-lg"
                    aria-label="Open menu"
                >
                    <Menu size={24} />
                </button>
            )}


            {/* Sidebar Container */}
            <aside
                className={cn(
                    "fixed z-40 flex flex-col overflow-hidden transition-all duration-300 ease-in-out bg-[#042178] shadow-2xl",
                    // Forest Theme Override
                    "bg-background border-r border-gray-800",
                    isMobileView
                        ? "top-0 left-0 h-full w-[280px]"
                        : "top-4 left-4 h-[calc(100vh-96px)] rounded-2xl border border-gray-800",
                    isMobileView && !isMobileOpen && "-translate-x-full",
                    !isMobileView && (shouldShowExpanded ? "w-[260px]" : "w-[70px]")
                )}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* Mobile Close Button */}
                {isMobileView && (
                    <div className="absolute top-4 right-4">
                        <button
                            onClick={() => setIsMobileOpen(false)}
                            className="p-1 text-gray-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>
                    </div>
                )}

                {/* Logo Area */}
                <div className={cn(
                    "flex items-center h-20 px-4 transition-all duration-300",
                    shouldShowExpanded ? "justify-start" : "justify-center"
                )}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                        <span className="text-white font-bold text-xl">P</span>
                    </div>
                    {shouldShowExpanded && (
                        <span className="ml-3 font-bold text-xl text-foreground tracking-tight">
                            Portfolio<span className="text-primary">.</span>
                        </span>
                    )}
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 scrollbar-none">
                    <ul className="space-y-2 px-3">
                        {menuItems.map((item) => {
                            const isActive = activeSection === item.route.replace("#", "") || (item.route === "/" && activeSection === "");

                            return (
                                <li key={item.id}>
                                    <Link
                                        href={item.route}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={cn(
                                            "flex items-center h-12 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                            isActive
                                                ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                                                : "text-gray-400 hover:text-white hover:bg-white/5",
                                            shouldShowExpanded ? "px-4" : "justify-center px-0"
                                        )}
                                        title={!shouldShowExpanded ? item.label : undefined}
                                    >
                                        {/* Active Indicator Bar (Left) */}
                                        {isActive && (
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                                        )}

                                        <item.icon className={cn(
                                            "shrink-0 transition-colors",
                                            isActive ? "text-primary" : "text-gray-400 group-hover:text-white",
                                            shouldShowExpanded ? "w-5 h-5 mr-3" : "w-6 h-6"
                                        )} />

                                        {shouldShowExpanded && (
                                            <span className={cn(
                                                "font-medium whitespace-nowrap overflow-hidden transition-all duration-300 opacity-100",
                                                isActive ? "text-white" : "text-gray-300 group-hover:text-white"
                                            )}>
                                                {item.label}
                                            </span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Bottom Actions */}
                <div className="p-4 border-t border-gray-800 space-y-4">
                    {/* Resume Button */}
                    <button
                        onClick={() => {
                            setIsResumeModalOpen(true);
                            setIsMobileOpen(false);
                        }}
                        className={cn(
                            "w-full flex items-center h-12 rounded-xl border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-200 group text-primary",
                            shouldShowExpanded ? "px-4" : "justify-center"
                        )}
                        title="Request Resume"
                    >
                        <FileText className={cn(
                            "shrink-0",
                            shouldShowExpanded ? "w-5 h-5 mr-3" : "w-6 h-6"
                        )} />
                        {shouldShowExpanded && (
                            <span className="font-medium">Resume</span>
                        )}
                    </button>

                    {/* Theme Toggle Integration */}
                    <div className={cn(
                        "flex items-center",
                        shouldShowExpanded ? "justify-between" : "justify-center"
                    )}>
                        <ThemeToggle />
                        {shouldShowExpanded && <span className="text-xs text-gray-500 font-medium">Switch Theme</span>}
                    </div>
                </div>
            </aside>

            {/* Bottom External Toggle */}
            {!isMobileView && (
                <SidebarToggle
                    isExpanded={isExpanded}
                    onToggle={() => setIsExpanded(!isExpanded)}
                />
            )}

            {/* Mobile Overlay */}
            <AnimatePresence>
                {isMobileView && isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileOpen(false)}
                        className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            <ResumeRequestModal
                isOpen={isResumeModalOpen}
                onClose={() => setIsResumeModalOpen(false)}
            />
        </>
    );
}
