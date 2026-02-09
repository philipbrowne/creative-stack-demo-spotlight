"use client";

import { useState, useEffect, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ScrollToTopProps {
  /** Scroll threshold before showing the button (in pixels) */
  threshold?: number;
  /** Only show on mobile devices */
  mobileOnly?: boolean;
}

/**
 * ScrollToTop Component
 * A subtle button that appears after scrolling down, allowing users to quickly return to the top.
 * Designed to be unobtrusive on mobile devices.
 */
export default function ScrollToTop({
  threshold = 400,
  mobileOnly = true,
}: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsVisible(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // Reduced motion: skip animations
  if (prefersReducedMotion) {
    return isVisible ? (
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-4 z-[100] flex h-10 w-10 items-center justify-center rounded-full border border-stroke-subtle bg-surface/80 text-content-secondary shadow-lg backdrop-blur-sm transition-colors hover:bg-surface hover:text-content ${
          mobileOnly ? "md:hidden" : ""
        }`}
        style={{
          marginBottom: "env(safe-area-inset-bottom, 0px)",
        }}
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    ) : null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <m.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          className={`fixed bottom-6 right-4 z-[100] flex h-10 w-10 items-center justify-center rounded-full border border-stroke-subtle bg-surface/80 text-content-secondary shadow-lg backdrop-blur-sm transition-colors hover:bg-surface hover:text-content ${
            mobileOnly ? "md:hidden" : ""
          }`}
          style={{
            marginBottom: "env(safe-area-inset-bottom, 0px)",
          }}
          aria-label="Scroll to top"
          whileTap={{ scale: 0.9 }}
        >
          <ChevronUp className="h-5 w-5" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
