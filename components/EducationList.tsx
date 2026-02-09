"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { GraduationCap } from "lucide-react";

export interface EducationItem {
  /** Institution name */
  institution: string;
  /** Degree or program name */
  degree: string;
  /** Field of study */
  field?: string;
  /** Year or date range */
  year?: string;
  /** Honors or distinctions */
  honors?: string;
  /** Institution logo URL */
  logo?: string;
  /** Location */
  location?: string;
}

export interface EducationListProps {
  /** Array of education items */
  items: EducationItem[];
  /** Title for the section */
  title?: string;
  /** Layout variant */
  variant?: "list" | "cards" | "compact";
  /** Show institution logos */
  showLogos?: boolean;
  /** Animate on scroll */
  animate?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Education List Component
 * Displays educational background with optional institution logos
 */
export default function EducationList({
  items,
  title,
  variant = "list",
  showLogos = true,
  animate = true,
  className = "",
}: EducationListProps) {
  if (!items || items.length === 0) {
    return null;
  }

  const Container = animate ? m.div : "div";
  const Item = animate ? m.div : "div";

  const containerProps = animate
    ? {
        variants: staggerContainer(0.1),
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, margin: "-50px" },
      }
    : {};

  const itemProps = animate ? { variants: staggerItem } : {};

  if (variant === "compact") {
    return (
      <div className={className}>
        {title && (
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            {title}
          </h3>
        )}
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li
              key={`${item.institution}-${index}`}
              className="flex items-start gap-3"
            >
              {showLogos && item.logo ? (
                <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-md bg-white/5">
                  <Image
                    src={item.logo}
                    alt={`${item.institution} logo`}
                    fill
                    className="object-contain p-1"
                  />
                </div>
              ) : (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-surface-secondary">
                  <GraduationCap className="h-4 w-4 text-content-muted" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium text-content">{item.degree}</p>
                <p className="text-sm text-content-secondary">
                  {item.institution}
                  {item.year && (
                    <span className="text-content-muted"> · {item.year}</span>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <div className={className}>
        {title && (
          <h3 className="mb-6 font-serif text-2xl text-content">{title}</h3>
        )}
        <Container className="grid gap-4 sm:grid-cols-2" {...containerProps}>
          {items.map((item, index) => (
            <Item
              key={`${item.institution}-${index}`}
              className="rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-5"
              {...itemProps}
            >
              <div className="flex items-start gap-4">
                {showLogos && item.logo ? (
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-white p-1">
                    <Image
                      src={item.logo}
                      alt={`${item.institution} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-surface-secondary">
                    <GraduationCap className="h-6 w-6 text-[var(--primary)]" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-content">{item.degree}</p>
                  {item.field && (
                    <p className="text-sm text-content-secondary">
                      {item.field}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-content-muted">
                    {item.institution}
                  </p>
                  {item.year && (
                    <p className="text-xs text-content-muted">{item.year}</p>
                  )}
                  {item.honors && (
                    <p className="mt-2 text-sm italic text-[var(--primary)]/80">
                      {item.honors}
                    </p>
                  )}
                </div>
              </div>
            </Item>
          ))}
        </Container>
      </div>
    );
  }

  // Default list variant
  return (
    <div className={className}>
      {title && (
        <h3 className="mb-6 font-serif text-2xl text-content">{title}</h3>
      )}
      <Container className="space-y-4" {...containerProps}>
        {items.map((item, index) => (
          <Item
            key={`${item.institution}-${index}`}
            className="rounded-lg border border-stroke-subtle bg-surface-secondary/30 p-4"
            {...itemProps}
          >
            <div className="flex flex-wrap items-start gap-4">
              {/* Logo or icon */}
              {showLogos && (
                <div className="flex-shrink-0">
                  {item.logo ? (
                    <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-white p-2">
                      <Image
                        src={item.logo}
                        alt={`${item.institution} logo`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-surface-secondary">
                      <GraduationCap className="h-7 w-7 text-[var(--primary)]" />
                    </div>
                  )}
                </div>
              )}

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-content">{item.degree}</p>
                    {item.field && (
                      <p className="text-sm text-content-secondary">
                        {item.field}
                      </p>
                    )}
                    <p className="text-sm text-content-secondary">
                      {item.institution}
                    </p>
                    {item.location && (
                      <p className="text-xs text-content-muted">
                        {item.location}
                      </p>
                    )}
                  </div>
                  {item.year && (
                    <span className="text-sm text-content-muted">
                      {item.year}
                    </span>
                  )}
                </div>
                {item.honors && (
                  <p className="mt-2 text-sm italic text-[var(--primary)]/80">
                    {item.honors}
                  </p>
                )}
              </div>
            </div>
          </Item>
        ))}
      </Container>
    </div>
  );
}

/**
 * Simple education badges (for sidebar/compact display)
 */
export function EducationBadges({
  items,
  className = "",
}: {
  items: Pick<EducationItem, "institution" | "degree" | "logo">[];
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item, index) => (
        <div
          key={`${item.institution}-${index}`}
          className="flex items-center gap-2 rounded-full border border-stroke-subtle bg-surface-secondary/50 px-3 py-1.5"
        >
          {item.logo && (
            <div className="relative h-4 w-4 overflow-hidden rounded-full">
              <Image
                src={item.logo}
                alt=""
                aria-hidden="true"
                fill
                className="object-contain"
              />
            </div>
          )}
          <span className="text-xs text-content-secondary">
            {item.institution}
          </span>
        </div>
      ))}
    </div>
  );
}
