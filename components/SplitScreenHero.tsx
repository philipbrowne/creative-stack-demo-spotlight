"use client";

import Link from "next/link";
import Image from "next/image";
import { m } from "framer-motion";
import { siteConfig } from "@/config/site";
import { easings } from "@/lib/animations";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: easings.smoothOut,
    },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.6,
      delay,
      ease: easings.smooth,
    },
  }),
};

export interface SplitScreenHeroProps {
  /** Override name from siteConfig */
  name?: string;
  /** Role/profession (e.g., "Actor • Singer • Voiceover Artist") */
  role?: string[];
  /** Override location from siteConfig */
  location?: string;
  /** Short bio/tagline */
  bio?: string;
  /** Headshot image URL */
  headshotUrl?: string;
  /** Headshot alt text */
  headshotAlt?: string;
  /** Primary CTA text */
  primaryCta?: string;
  /** Primary CTA href */
  primaryHref?: string;
  /** Secondary CTA text */
  secondaryCta?: string;
  /** Secondary CTA href */
  secondaryHref?: string;
  /** Optional IMDB link */
  imdbUrl?: string;
  /** Show availability badge */
  showAvailability?: boolean;
  /** Availability text */
  availabilityText?: string;
}

/**
 * Format role array with bullet separators
 */
function formatRole(role: string[]): React.ReactNode {
  return role.map((r, i) => (
    <span key={r}>
      {r}
      {i < role.length - 1 && (
        <span className="mx-2 text-[var(--primary)]" aria-hidden="true">
          •
        </span>
      )}
    </span>
  ));
}

/**
 * Split-Screen Hero Component
 *
 * Designed specifically for actors and performers:
 * - Left side: Sticky headshot that stays fixed while content scrolls
 * - Right side: Name, role, bio, and CTAs
 * - Mobile: Stacks vertically with large banner headshot
 *
 * Features:
 * - 50/50 split on desktop, stacked on mobile
 * - Headshot is sticky (position: sticky) on desktop
 * - Professional actor-focused layout
 * - Responsive with smooth animations
 */
export default function SplitScreenHero({
  name = siteConfig.name,
  role = siteConfig.role,
  location = siteConfig.location,
  bio = siteConfig.bio,
  headshotUrl,
  headshotAlt,
  primaryCta = "View Reel",
  primaryHref = "/reel",
  secondaryCta = "View Resume",
  secondaryHref = "/resume",
  imdbUrl,
  showAvailability = true,
  availabilityText = "Available for bookings",
}: SplitScreenHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      data-testid="split-hero-section"
      className="relative min-h-screen bg-surface"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left Side - Headshot (sticky on desktop) */}
        <div className="relative h-[60vh] w-full lg:sticky lg:top-0 lg:h-screen lg:w-1/2">
          {/* Headshot Image */}
          {headshotUrl ? (
            <Image
              src={headshotUrl}
              alt={headshotAlt || `Professional headshot of ${name}`}
              fill
              priority
              fetchPriority="high"
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
            />
          ) : (
            // Placeholder when no image
            <div className="flex h-full w-full items-center justify-center bg-surface-secondary">
              <div className="text-center text-content-muted">
                <svg
                  className="mx-auto mb-4 h-16 w-16 opacity-30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
                <p className="text-sm">Headshot</p>
              </div>
            </div>
          )}

          {/* Gradient overlay for text readability on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent lg:hidden" />

          {/* Vignette overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.3) 100%)",
            }}
          />
        </div>

        {/* Right Side - Content */}
        <div className="relative flex w-full flex-col justify-center px-6 py-12 lg:min-h-screen lg:w-1/2 lg:px-12 xl:px-16">
          <m.div
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-lg lg:max-w-xl"
          >
            {/* Availability Badge */}
            {showAvailability && (
              <m.div
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-2"
                variants={fadeIn}
                custom={0}
              >
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--primary)]" />
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
                  {availabilityText}
                </span>
              </m.div>
            )}

            {/* Location */}
            <m.p
              className="mb-4 text-sm font-medium uppercase tracking-widest text-content-muted"
              variants={fadeInUp}
              custom={0.1}
            >
              {location}
            </m.p>

            {/* Name - Large Display */}
            <m.h1
              data-testid="hero-name"
              className="mb-4 font-sans text-4xl font-black uppercase tracking-tight text-content sm:text-5xl lg:text-6xl xl:text-7xl"
              variants={fadeInUp}
              custom={0.15}
            >
              {name}
            </m.h1>

            {/* Role */}
            {role && role.length > 0 && (
              <m.p
                className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--primary)] sm:text-base"
                variants={fadeInUp}
                custom={0.2}
              >
                {formatRole(role)}
              </m.p>
            )}

            {/* Bio */}
            {bio && (
              <m.p
                className="mb-8 max-w-md text-base leading-relaxed text-content-secondary lg:text-lg"
                variants={fadeInUp}
                custom={0.25}
              >
                {bio}
              </m.p>
            )}

            {/* CTA Buttons */}
            <m.div
              className="flex flex-col gap-4 sm:flex-row"
              variants={fadeInUp}
              custom={0.3}
            >
              {/* Primary CTA - Solid */}
              <Link
                href={primaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-none border-2 border-[var(--primary)] bg-[var(--primary)] px-8 py-4 text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-transparent hover:text-[var(--primary)]"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                {primaryCta}
              </Link>

              {/* Secondary CTA - Ghost */}
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-none border-2 border-stroke px-8 py-4 text-sm font-bold uppercase tracking-wider text-content transition-all duration-300 hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {secondaryCta}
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
            </m.div>

            {/* IMDB Link */}
            {imdbUrl && (
              <m.div className="mt-8" variants={fadeInUp} custom={0.35}>
                <a
                  href={imdbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-content-muted transition-colors hover:text-[var(--primary)]"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14.31 9.588v.007c-.077-.003-.153-.006-.234-.006-.168 0-.333.012-.496.028l-.049-.031v4.828l.065-.025c.153.023.318.037.48.037.09 0 .178-.003.265-.008V9.588zm-1.26 4.835V9.58c-.36.054-.708.138-1.038.253v4.79c.33.115.677.199 1.038.253zM8.818 9.897v4.247c.299-.082.598-.144.9-.185v-3.859c-.302-.051-.602-.12-.9-.203zm1.8.277v3.639c.301-.021.599-.033.9-.033s.6.012.9.033V10.17c-.301-.023-.6-.035-.9-.035-.301 0-.6.012-.9.035zm5.393-.24v4.232c.329.065.649.145.963.244v-4.772a9.23 9.23 0 00-.963.296zM7.033 14.41c-.335-.077-.665-.178-.99-.296v4.75c.325.117.655.218.99.296v-4.75zm-.99-4.81v.003l.005 4.814.015.006c.33.117.66.219.99.295V9.927c-.333-.074-.665-.173-.99-.29l-.02-.037zm10.127-.287v4.83c.34.135.669.291.98.468v-5.509a8.5 8.5 0 00-.98.211zm.98 8.373v-2.641c-.311.177-.64.333-.98.468v2.173c.34-.135.669-.291.98-.468z" />
                    <path d="M22.5 12c0 5.799-4.701 10.5-10.5 10.5S1.5 17.799 1.5 12 6.201 1.5 12 1.5 22.5 6.201 22.5 12zm-1.5 0c0-4.971-4.029-9-9-9s-9 4.029-9 9 4.029 9 9 9 9-4.029 9-9z" />
                  </svg>
                  View on IMDb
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
                      d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                    />
                  </svg>
                </a>
              </m.div>
            )}
          </m.div>
        </div>
      </div>
    </section>
  );
}
