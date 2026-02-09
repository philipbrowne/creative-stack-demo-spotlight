"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { m, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  GithubSvgIcon,
  LinkedinSvgIcon,
  InstagramSvgIcon,
  TwitterSvgIcon,
  YoutubeSvgIcon,
} from "@/components/Icons";
import Toast from "@/components/Toast";
import LocationIndicator from "@/components/LocationIndicator";

/**
 * Hook to detect if device is mobile (for disabling parallax)
 */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.matchMedia("(max-width: 768px)").matches ||
          "ontouchstart" in window ||
          navigator.maxTouchPoints > 0,
      );
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

interface BigContactProps {
  /** Section ID for anchor links (e.g., "contact" for #contact) */
  id?: string;
  /** Override the default title */
  title?: string;
  /** Override the default subtitle */
  subtitle?: string;
  /** Show availability status badge */
  showAvailability?: boolean;
  /** Availability status text */
  availabilityText?: string;
  /** Show location indicator */
  showLocation?: boolean;
  /** Show back to home link */
  showBackLink?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Enable parallax reveal effect */
  enableParallax?: boolean;
}

export default function BigContact({
  id,
  title = "Let's Work Together",
  subtitle = "Available for performances, instruction, and collaborations",
  showAvailability = true,
  availabilityText = "Available for bookings",
  showLocation = true,
  showBackLink = false,
  className = "",
  enableParallax = false,
}: BigContactProps) {
  const [showToast, setShowToast] = useState(false);
  const [showCopyFlash, setShowCopyFlash] = useState(false);
  const copyButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Parallax effect - disabled on mobile for performance
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Only enable parallax on desktop
  const shouldUseParallax = enableParallax && !isMobile;

  const { links } = siteConfig;

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setShowCopyFlash(true);
      setShowToast(true);
      setTimeout(() => setShowCopyFlash(false), 300);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  }, [links.email]);

  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);

  const socialLinkItems = [
    links.github && {
      name: "GitHub",
      href: links.github,
      icon: <GithubSvgIcon className="h-6 w-6" />,
    },
    links.linkedin && {
      name: "LinkedIn",
      href: links.linkedin,
      icon: <LinkedinSvgIcon className="h-6 w-6" />,
    },
    links.instagram && {
      name: "Instagram",
      href: links.instagram,
      icon: <InstagramSvgIcon className="h-6 w-6" />,
    },
    links.twitter && {
      name: "Twitter",
      href: links.twitter,
      icon: <TwitterSvgIcon className="h-6 w-6" />,
    },
    links.youtube && {
      name: "YouTube",
      href: links.youtube,
      icon: <YoutubeSvgIcon className="h-6 w-6" />,
    },
  ].filter(Boolean) as { name: string; href: string; icon: React.ReactNode }[];

  const content = (
    <div
      id={!enableParallax ? id : undefined}
      data-testid="contact-section"
      className={`relative overflow-hidden ${className}`}
    >
      {/* Spotlight radial gradient background */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,var(--primary)_0%,transparent_70%)] opacity-10 blur-3xl"
        aria-hidden="true"
      />

      {/* Main content */}
      <m.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto w-full max-w-2xl px-content-sm text-center sm:px-0"
      >
        {/* Location indicator */}
        {showLocation && (
          <div className="mb-content-md">
            <LocationIndicator />
          </div>
        )}

        {/* Title */}
        <h2 className="mb-content-sm font-serif text-4xl leading-tight tracking-tight text-content sm:text-5xl">
          {title}
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mb-content-lg max-w-lg text-base text-content-secondary sm:text-lg md:text-xl">
          {subtitle}
        </p>

        {/* Availability badge */}
        {showAvailability && (
          <div className="mb-content-lg flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-success)]/30 bg-[var(--color-success-bg)] px-4 py-1.5 text-sm text-[var(--color-success)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-success)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-success)]" />
              </span>
              {availabilityText}
            </span>
          </div>
        )}

        {/* Glass card with contact info */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto max-w-xl rounded-2xl border border-stroke-subtle bg-surface-card/80 p-content-md shadow-elevation-2 backdrop-blur-xl sm:rounded-3xl sm:p-content-lg md:p-10"
        >
          {/* Email - Large display */}
          <div className="mb-content-md sm:mb-content-lg">
            <p className="mb-content-xs text-xs font-semibold uppercase tracking-wider text-content-muted sm:mb-content-sm sm:text-sm">
              Email
            </p>
            <a
              href={`mailto:${links.email}`}
              data-testid="contact-email"
              className="block select-all break-all text-xl font-medium text-[var(--primary)] transition-colors duration-200 hover:opacity-80 sm:text-2xl md:text-3xl lg:text-4xl"
            >
              {links.email}
            </a>
          </div>

          {/* Action buttons */}
          <div className="mb-content-md flex flex-col gap-content-xs sm:mb-content-lg sm:flex-row sm:gap-content-sm">
            <a
              href={`mailto:${links.email}`}
              className="btn-primary flex flex-1 items-center justify-center gap-2 py-3"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              Send Email
            </a>
            <div className="tooltip-container relative flex-1">
              <button
                ref={copyButtonRef}
                onClick={copyEmail}
                className={`w-full rounded-full border border-stroke bg-surface-secondary px-6 py-3 text-sm font-medium text-content transition-all duration-150 hover:bg-surface-tertiary ${
                  showCopyFlash ? "scale-95 bg-[var(--primary)]/20" : ""
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
                    />
                  </svg>
                  Copy Email
                </span>
              </button>
              <span className="tooltip">Click to copy</span>
            </div>
          </div>

          {/* Response time note */}
          <p className="mb-content-md text-sm text-content-muted sm:mb-content-lg">
            Typically responds within 24 hours
          </p>

          {/* Divider */}
          <div className="mb-content-md border-t border-stroke-subtle sm:mb-content-lg" />

          {/* Social links - Large circles with hover glow */}
          <div>
            <p className="mb-content-sm text-xs uppercase tracking-widest text-content-muted sm:mb-content-md">
              Connect on social
            </p>
            <div className="flex flex-wrap items-center justify-center gap-content-sm sm:gap-content-md">
              {socialLinkItems.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-stroke text-content-secondary transition-all duration-200 [@media(hover:hover)]:hover:scale-110 [@media(hover:hover)]:hover:border-[var(--primary)] [@media(hover:hover)]:hover:text-[var(--primary)] [@media(hover:hover)]:hover:shadow-glow-md"
                  aria-label={`Connect on ${social.name}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </m.div>

        {/* Back to Home link */}
        {showBackLink && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-section-sm sm:mt-section-md"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-content-muted transition-colors duration-200 hover:text-[var(--primary)]"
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
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Back to Home
            </Link>
          </m.div>
        )}
      </m.div>

      {/* Toast notification */}
      <Toast
        message="Email copied to clipboard"
        isVisible={showToast}
        onClose={handleCloseToast}
      />
    </div>
  );

  // Wrap in parallax container if enabled (disabled on mobile for performance)
  if (shouldUseParallax) {
    return (
      <div id={id} ref={containerRef} className="relative">
        <m.div style={{ y, opacity }}>{content}</m.div>
      </div>
    );
  }

  return content;
}
