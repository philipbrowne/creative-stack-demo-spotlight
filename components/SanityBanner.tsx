"use client";

import { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Camera, X } from "lucide-react";

export interface SanityBannerProps {
  /** Storage key for persistence */
  storageKey?: string;
}

/**
 * SanityBanner - Bottom dismissible banner for Sanity configuration warning
 * Shows when Sanity is not configured, links to Sanity dashboard
 */
export default function SanityBanner({
  storageKey = "sanity-banner-dismissed",
}: SanityBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if banner was previously dismissed
    const dismissed = localStorage.getItem(storageKey);
    setIsVisible(!dismissed);
  }, [storageKey]);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem(storageKey, "true");
  };

  // Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <m.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg sm:bottom-6 sm:left-6 sm:right-6"
        >
          <div className="rounded-xl border border-amber-500/20 bg-surface-secondary/95 p-4 shadow-xl backdrop-blur-sm">
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-amber-500/10">
                <Camera className="h-5 w-5 text-amber-400" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-content">
                  Connect Sanity CMS
                </p>
                <p className="mt-1 text-xs text-content-secondary">
                  Set up your Sanity project to manage gallery images.{" "}
                  <a
                    href="https://www.sanity.io/manage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-amber-400 underline underline-offset-2 hover:text-amber-300"
                  >
                    Open Sanity Dashboard
                  </a>
                </p>
              </div>

              {/* Dismiss button */}
              <button
                onClick={handleDismiss}
                className="flex-shrink-0 rounded-full p-1.5 text-content-muted transition-colors hover:bg-surface-tertiary hover:text-content"
                aria-label="Dismiss banner"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
