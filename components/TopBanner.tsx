"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";

export interface TopBannerProps {
  /** Banner message text */
  message: string;
  /** Optional link URL */
  href?: string;
  /** Link text (if href provided) */
  linkText?: string;
  /** Whether the banner can be dismissed */
  dismissible?: boolean;
  /** Storage key for persistence (if dismissible) */
  storageKey?: string;
  /** Variant style */
  variant?: "default" | "primary" | "success" | "warning" | "info";
  /** Optional icon */
  icon?: React.ReactNode;
}

/**
 * TopBanner - Announcement banner for site-wide notifications
 * Positioned at the very top of the page, above navigation
 * Inspired by web-portfolio announcement patterns
 */
export default function TopBanner({
  message,
  href,
  linkText = "Learn more",
  dismissible = true,
  storageKey = "top-banner-dismissed",
  variant = "primary",
  icon,
}: TopBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if banner was previously dismissed
    if (dismissible && storageKey) {
      const dismissed = localStorage.getItem(storageKey);
      setIsVisible(!dismissed);
    } else {
      setIsVisible(true);
    }
  }, [dismissible, storageKey]);

  const handleDismiss = () => {
    setIsVisible(false);
    if (storageKey) {
      localStorage.setItem(storageKey, "true");
    }
  };

  const variantStyles = {
    default: {
      bg: "bg-surface-secondary",
      border: "border-stroke-subtle",
      text: "text-content-secondary",
      link: "text-content hover:text-content-secondary",
    },
    primary: {
      bg: "bg-[rgba(var(--primary-rgb),0.1)]",
      border: "border-[rgba(var(--primary-rgb),0.2)]",
      text: "text-[var(--primary)]",
      link: "text-content hover:text-[var(--primary)]",
    },
    success: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      text: "text-emerald-400",
      link: "text-content hover:text-emerald-400",
    },
    warning: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      text: "text-amber-400",
      link: "text-content hover:text-amber-400",
    },
    info: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      text: "text-blue-400",
      link: "text-content hover:text-blue-400",
    },
  };

  const styles = variantStyles[variant];

  // Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <m.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={`relative overflow-hidden border-b ${styles.bg} ${styles.border}`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-4 px-4 py-2.5 sm:px-6">
            {/* Icon */}
            {icon && (
              <span className={`flex-shrink-0 ${styles.text}`}>{icon}</span>
            )}

            {/* Message */}
            <p className={`text-center text-sm ${styles.text}`}>
              {message}
              {href && (
                <>
                  {" "}
                  <Link
                    href={href}
                    className={`inline-flex items-center gap-1 font-medium underline underline-offset-4 transition-colors ${styles.link}`}
                  >
                    {linkText}
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </Link>
                </>
              )}
            </p>

            {/* Dismiss button */}
            {dismissible && (
              <button
                onClick={handleDismiss}
                className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 transition-colors hover:bg-surface-tertiary sm:right-4 ${styles.text}`}
                aria-label="Dismiss banner"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Preset: New feature announcement
 */
TopBanner.NewFeature = function NewFeatureBanner({
  feature,
  href,
}: {
  feature: string;
  href?: string;
}) {
  return (
    <TopBanner
      message={`New: ${feature}`}
      href={href}
      linkText="Check it out"
      variant="info"
      storageKey={`new-feature-${feature.toLowerCase().replace(/\s+/g, "-")}`}
    />
  );
};
