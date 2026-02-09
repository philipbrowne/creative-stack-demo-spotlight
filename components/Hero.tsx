"use client";

import Link from "next/link";
import Image from "next/image";
import { m } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ScrollIndicator } from "./ScrollIndicator";
import { easings } from "@/lib/animations";
import { useReducedMotion } from "@/lib/useReducedMotion";

// LCP Optimization: Custom stagger container that starts visible
// This prevents the initial opacity: 0 from delaying LCP elements
const lcpOptimizedContainer = {
  hidden: { opacity: 1 }, // Start visible for LCP
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0,
    },
  },
};

// Staggered child variant with customizable delay
// LCP-critical flag for instant rendering of above-the-fold elements
const staggerChild = (delay: number = 0, isLcpCritical: boolean = false) => ({
  hidden: isLcpCritical ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: isLcpCritical
      ? { duration: 0 }
      : {
          duration: 0.4, // Reduced from 0.5s for snappier feel
          delay,
          ease: easings.smoothOut,
        },
  },
});

export interface HeroProps {
  /** Override name from siteConfig */
  name?: string;
  /** Override tagline from siteConfig */
  tagline?: string;
  /** Override role array from siteConfig (displayed with bullet separators) */
  role?: string[];
  /** Override location from siteConfig */
  location?: string;
  /** Primary CTA text */
  primaryCta?: string;
  /** Primary CTA href */
  primaryHref?: string;
  /** Secondary CTA text */
  secondaryCta?: string;
  /** Secondary CTA href */
  secondaryHref?: string;
  /** Background image URL for overlay mode */
  backgroundImage?: string;
  /** Background video URL (mp4 recommended) */
  backgroundVideo?: string;
  /** Background video poster image (shown before video loads) */
  videoPoster?: string;
  /** Enable overlay mode with vignette and gradient overlays */
  overlay?: boolean;
  /** Show scroll indicator */
  showScrollIndicator?: boolean;
  /** Scroll indicator label (e.g., "Services", "Work", "Portfolio") */
  scrollLabel?: string;
  /** Target section ID for scroll indicator (without #) */
  scrollTargetId?: string;
}

/**
 * Split name into first name and surname for styling
 * First name: white, Surname: primary color
 */
export function splitName(name: string): {
  firstName: string;
  lastName: string;
} {
  const parts = name.trim().split(/\s+/);
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" "),
  };
}

/**
 * Format role array with bullet separators
 */
function formatRole(role: string[]): React.ReactNode {
  return role.map((r, i) => (
    <span key={r}>
      {r}
      {i < role.length - 1 && (
        <span
          className="mx-1.5 xs:mx-2 text-[var(--primary)]"
          aria-hidden="true"
        >
          •
        </span>
      )}
    </span>
  ));
}

/**
 * Dynamic Hero component with overlay mode support
 *
 * Features:
 * - Overlay mode with vignette and radial gradient for text readability
 * - Responsive H1 sizing via clamp-based typography from globals.css
 * - Name splitting with primary-colored surname
 * - Role with bullet separators
 * - Solid + Ghost button pair with shadow tokens
 * - Bottom-fade gradient mask
 * - Animated scroll indicator
 * - Fade-in-up animations
 * - Progressive xs: breakpoints for smooth mobile scaling
 * - 50% image/video opacity on mobile
 */
export default function Hero({
  name = siteConfig.name,
  tagline = siteConfig.tagline,
  role = siteConfig.role,
  location = siteConfig.location,
  primaryCta = "About Me",
  primaryHref = "/about",
  secondaryCta = "View Services",
  secondaryHref = "/services",
  backgroundImage,
  backgroundVideo,
  videoPoster,
  overlay = false,
  showScrollIndicator = true,
  scrollLabel = "Services",
  scrollTargetId = "services",
}: HeroProps) {
  const { firstName, lastName } = splitName(name);
  const prefersReducedMotion = useReducedMotion();
  const hasBackgroundImage = !!backgroundImage;
  const hasBackgroundVideo = !!backgroundVideo;
  const showOverlay = overlay || hasBackgroundImage || hasBackgroundVideo;

  return (
    <section
      data-testid="hero-section"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Video (optional) */}
      {hasBackgroundVideo && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={videoPoster}
            className="h-full w-full object-cover opacity-50 md:opacity-70"
          >
            <source src={backgroundVideo} type="video/mp4" />
            {/* Fallback to poster image if video not supported */}
          </video>
        </div>
      )}

      {/* Background Image (optional, fallback if no video) */}
      {/* LCP optimization: priority + fetchpriority="high" for fastest loading */}
      {hasBackgroundImage && !hasBackgroundVideo && (
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            fill
            priority
            fetchPriority="high"
            className="object-cover opacity-50 md:opacity-100"
            sizes="100vw"
            quality={85}
          />
        </div>
      )}

      {/* Overlay layers for text readability */}
      {showOverlay && (
        <>
          {/* Vignette overlay - darker edges */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.8) 100%)",
            }}
          />
          {/* Center radial gradient - subtle lightening for text area */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, transparent 50%)",
            }}
          />
        </>
      )}

      {/* Subtle gradient background (non-overlay mode) */}
      {!showOverlay && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-surface-secondary/50 via-transparent to-transparent" />
          {/* Decorative accent orb */}
          <div
            className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.03] blur-3xl"
            style={{ backgroundColor: "var(--primary)" }}
          />
          {/* Primary color orb accent */}
          <div
            className="absolute -left-[10%] top-[10%] h-[400px] w-[400px] rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse, rgba(var(--primary-rgb), 0.4) 0%, transparent 70%)",
            }}
          />
        </>
      )}

      {/* Bottom fade gradient mask */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32"
        style={{
          background:
            "linear-gradient(to top, var(--bg-primary) 0%, transparent 100%)",
        }}
      />

      {/* Content - Framer Motion staggered animations */}
      {/* LCP Optimization: Using lcpOptimizedContainer which starts visible */}
      <m.div
        className="container-content relative z-10 text-center"
        initial="hidden"
        animate="visible"
        variants={lcpOptimizedContainer}
      >
        {/* Availability Badge - LCP-critical for instant render */}
        <m.div
          className="mb-4 xs:mb-5 sm:mb-6 inline-flex items-center gap-1.5 xs:gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-3 xs:px-4 py-1.5 xs:py-2"
          variants={staggerChild(0, true)}
        >
          <span className="relative flex h-2 w-2">
            {!prefersReducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" />
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
            Available for bookings
          </span>
        </m.div>

        {/* Location tag - uppercase, tracking-widest - LCP-critical */}
        <m.p
          className="mb-3 xs:mb-4 text-xs xs:text-sm font-medium uppercase tracking-widest text-content-muted"
          variants={staggerChild(0, true)}
        >
          {location}
        </m.p>

        {/* Name - H1 with clamp-based responsive sizing from globals.css */}
        {/* LCP-critical: renders instantly without animation delay */}
        {/* Using static h1 wrapped in m.div for LCP - h1 is visible immediately */}
        <m.div variants={staggerChild(0, true)}>
          <h1
            data-testid="hero-name"
            className="mb-3 xs:mb-4 font-serif font-bold text-content drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          >
            <span className="text-content">{firstName}</span>
            {lastName && (
              <>
                <br className="sm:hidden" />
                <span className="sm:ml-4" style={{ color: "var(--primary)" }}>
                  {lastName}
                </span>
              </>
            )}
          </h1>
        </m.div>

        {/* Role with bullet separators - reduced gap to match web-portfolio */}
        {role && role.length > 0 && (
          <m.p
            className="mb-3 xs:mb-4 font-sans text-xs xs:text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-content-secondary"
            variants={staggerChild(0.15)}
          >
            {formatRole(role)}
          </m.p>
        )}

        {/* Tagline (if no role, show tagline) */}
        {(!role || role.length === 0) && tagline && (
          <m.p
            className="mb-3 xs:mb-4 font-sans text-xs xs:text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-content-secondary"
            variants={staggerChild(0.15)}
          >
            {tagline}
          </m.p>
        )}

        {/* CTA Buttons - Solid Gold + Ghost White pattern */}
        <m.div
          className="mt-6 xs:mt-8 sm:mt-10 flex flex-col items-center justify-center gap-3 xs:gap-4 sm:flex-row"
          variants={staggerChild(0.2)}
        >
          {/* Solid primary button - Gold with glow */}
          <Link
            href={primaryHref}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 xs:px-8 py-3 xs:py-3.5 text-sm xs:text-base font-semibold text-black shadow-glow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-md active:translate-y-0 active:scale-[0.98] active:shadow-active sm:w-auto"
          >
            {primaryCta}
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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

          {/* Ghost secondary button - border with hover fill */}
          <Link
            href={secondaryHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-stroke bg-transparent px-6 xs:px-8 py-3 xs:py-3.5 text-sm xs:text-base font-semibold text-content transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-surface hover:shadow-hover active:translate-y-0 active:scale-[0.98] active:shadow-active sm:w-auto"
          >
            {secondaryCta}
          </Link>
        </m.div>
      </m.div>

      {/* Scroll indicator */}
      {showScrollIndicator && (
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 hide-landscape">
          <ScrollIndicator label={scrollLabel} targetId={scrollTargetId} />
        </div>
      )}
    </section>
  );
}
