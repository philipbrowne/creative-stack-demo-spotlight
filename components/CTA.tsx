"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

interface CTAProps {
  /** Headline text */
  headline?: string;
  /** Supporting text */
  description?: string;
  /** Primary button text */
  primaryText?: string;
  /** Primary button link */
  primaryHref?: string;
  /** Secondary button text (optional) */
  secondaryText?: string;
  /** Secondary button link */
  secondaryHref?: string;
  /** Visual variant */
  variant?: "default" | "minimal" | "gradient";
  /** Additional class names */
  className?: string;
}

/**
 * CTA Component
 * Global call-to-action section for conversions
 */
export default function CTA({
  headline = "Ready to Work Together?",
  description = "Let's discuss your next project and bring your vision to life.",
  primaryText = "Get in Touch",
  primaryHref = `mailto:${siteConfig.links.email}`,
  secondaryText,
  secondaryHref,
  variant = "default",
  className = "",
}: CTAProps) {
  const variantStyles = {
    default: "bg-surface-secondary/50 border border-stroke-subtle",
    minimal: "bg-transparent",
    gradient:
      "bg-gradient-to-br from-surface-secondary via-surface-tertiary/50 to-surface-secondary border border-stroke-subtle",
  };

  return (
    <section
      className={`relative overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12 sm:py-20 ${variantStyles[variant]} ${className}`}
    >
      {/* Decorative glow */}
      {variant !== "minimal" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 0%, var(--primary) 0%, transparent 50%)`,
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-2xl">
        <h2 className="font-serif text-3xl font-bold text-content sm:text-4xl lg:text-5xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-content-secondary">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryHref}
            className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full px-8 py-3 font-medium text-black transition-all duration-300 hover:scale-105 hover:opacity-90"
            style={{ backgroundColor: "var(--primary)" }}
          >
            {primaryText}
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
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>

          {secondaryText && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-stroke bg-surface-tertiary px-8 py-3 font-medium text-content transition-all duration-300 hover:border-stroke hover:bg-surface-secondary"
            >
              {secondaryText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
