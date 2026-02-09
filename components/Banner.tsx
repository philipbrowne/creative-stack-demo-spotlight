"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface BannerProps {
  /** Banner message text */
  message: string;
  /** Optional link URL */
  href?: string;
  /** Optional link text */
  linkText?: string;
  /** Banner ID for localStorage (to remember dismissal) */
  id?: string;
  /** Show close button */
  dismissible?: boolean;
  /** Banner variant */
  variant?: "default" | "alert" | "success";
  /** Custom class name */
  className?: string;
}

/**
 * Banner Component
 * Site-wide promotional banner that can be dismissed
 */
export default function Banner({
  message,
  href,
  linkText = "Learn more",
  id = "promo-banner",
  dismissible = true,
  variant = "default",
  className = "",
}: BannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Check if banner was previously dismissed
    const dismissed = localStorage.getItem(`banner-${id}-dismissed`);
    if (!dismissed) {
      setIsVisible(true);
    }
  }, [id]);

  const handleDismiss = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsVisible(false);
      localStorage.setItem(`banner-${id}-dismissed`, "true");
    }, 300);
  };

  if (!isVisible) {
    return null;
  }

  const variantStyles = {
    default:
      "bg-gradient-to-r from-surface-secondary via-surface-tertiary to-surface-secondary text-content",
    alert: "bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-surface",
    success:
      "bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 text-surface",
  };

  return (
    <div
      className={`fixed left-0 right-0 top-0 z-[60] flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-medium transition-transform duration-300 ${
        variantStyles[variant]
      } ${isAnimating ? "-translate-y-full" : "translate-y-0"} ${className}`}
      role="banner"
    >
      <span className="text-center">{message}</span>

      {href && (
        <Link
          href={href}
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
            variant === "default"
              ? "bg-black/20 hover:bg-black/30"
              : "bg-white/20 hover:bg-white/30"
          }`}
        >
          {linkText}
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
      )}

      {dismissible && (
        <button
          onClick={handleDismiss}
          className={`ml-2 rounded-full p-1 transition-colors ${
            variant === "default" ? "hover:bg-black/20" : "hover:bg-white/20"
          }`}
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
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
