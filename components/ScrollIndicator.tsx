"use client";

import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { throttle } from "@/lib/utils";

interface ScrollIndicatorProps {
  className?: string;
  /** Label text shown above the chevron (e.g., "Services", "Work", "About") */
  label?: string;
  /** Target element ID to scroll to (without the #) */
  targetId?: string;
}

/**
 * Interactive scroll indicator with bouncing chevron
 * Matches web-portfolio pattern for better UX:
 * - Clickable to scroll to target section
 * - Contextual label (not generic "Scroll")
 * - Smooth bouncing chevron animation
 * - Hides after user scrolls past threshold
 */
export function ScrollIndicator({
  className = "",
  label = "Explore",
  targetId,
}: ScrollIndicatorProps) {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      // Hide after scrolling past 100px
      if (window.scrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    // Throttle scroll handler for performance (100ms is sufficient for visibility toggle)
    const throttledHandleScroll = throttle(handleScroll, 100);

    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledHandleScroll);
  }, []);

  const handleClick = () => {
    if (targetId) {
      const element = document.getElementById(targetId);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      // Scroll down one viewport height if no target specified
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  if (!visible) return null;

  return (
    <m.button
      onClick={handleClick}
      className={`flex cursor-pointer flex-col items-center gap-1 text-content-muted transition-colors hover:text-content-secondary ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      aria-label={`Scroll to ${label.toLowerCase()}`}
    >
      {/* Label */}
      <span className="text-xs font-medium uppercase tracking-widest">
        {label}
      </span>

      {/* Bouncing Chevron - disabled when user prefers reduced motion */}
      <m.div
        animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
        transition={
          prefersReducedMotion
            ? {}
            : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <ChevronDown className="h-5 w-5" />
      </m.div>
    </m.button>
  );
}

export default ScrollIndicator;
