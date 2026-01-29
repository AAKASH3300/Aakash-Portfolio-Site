"use client";

import { memo } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface SidebarToggleProps {
    isExpanded: boolean;
    onToggle: () => void;
    isMobileView?: boolean;
}

const SidebarToggle = memo(function SidebarToggle({
    isExpanded,
    onToggle,
    isMobileView = false,
}: SidebarToggleProps) {
    if (isMobileView) {
        return null;
    }

    return (
        <button
            onClick={onToggle}
            className={cn(
                "fixed z-50 flex items-center justify-center", // Back to fixed
                "w-10 h-10 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 ease-in-out",
                "bg-surface border border-primary/20 hover:border-primary text-primary hover:text-accent",
                "focus:outline-none focus:ring-2 focus:ring-emerald-500/50",
                "bottom-8" // Fixed at bottom
            )}
            style={{
                left: "51px", // Center of collapsed sidebar (16px left + 35px center)
                transform: "translateX(-50%)",
            }}
            aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        >
            <ChevronRight
                className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isExpanded ? "rotate-180" : "rotate-0"
                )}
            />
        </button>
    );
});

export default SidebarToggle;
