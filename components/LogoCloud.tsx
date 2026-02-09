"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

export interface LogoItem {
  /** Organization/company name */
  name: string;
  /** Logo image URL */
  logo?: string;
  /** Optional link to organization */
  href?: string;
}

export interface LogoCloudProps {
  /** Array of logo items */
  items: LogoItem[];
  /** Section title */
  title?: string;
  /** Layout variant */
  variant?: "grid" | "inline" | "marquee";
  /** Show organization names */
  showNames?: boolean;
  /** Animate on scroll */
  animate?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Logo Cloud Component
 * Displays organization/company logos in various layouts
 */
export default function LogoCloud({
  items,
  title,
  variant = "grid",
  showNames = false,
  animate = true,
  className = "",
}: LogoCloudProps) {
  if (!items || items.length === 0) {
    return null;
  }

  const Container = animate ? m.div : "div";
  const Item = animate ? m.div : "div";

  const containerProps = animate
    ? {
        variants: staggerContainer(0.05),
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, margin: "-50px" },
      }
    : {};

  const itemProps = animate ? { variants: staggerItem } : {};

  if (variant === "inline") {
    return (
      <div className={className}>
        {title && (
          <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-content-muted">
            {title}
          </h3>
        )}
        <Container
          className="flex flex-wrap items-center justify-center gap-6 md:gap-8"
          {...containerProps}
        >
          {items.map((item, index) => (
            <Item key={`${item.name}-${index}`} {...itemProps}>
              <LogoItemDisplay item={item} showName={showNames} size="md" />
            </Item>
          ))}
        </Container>
      </div>
    );
  }

  if (variant === "marquee") {
    return (
      <div className={`overflow-hidden ${className}`}>
        {title && (
          <h3 className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-content-muted">
            {title}
          </h3>
        )}
        <div className="relative">
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-surface to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-surface to-transparent" />

          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
            {/* Duplicate items for seamless loop */}
            {[...items, ...items].map((item, index) => (
              <LogoItemDisplay
                key={`${item.name}-${index}`}
                item={item}
                showName={showNames}
                size="lg"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default grid variant
  return (
    <div className={className}>
      {title && (
        <h3 className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-content-muted">
          {title}
        </h3>
      )}
      <Container
        className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
        {...containerProps}
      >
        {items.map((item, index) => (
          <Item
            key={`${item.name}-${index}`}
            className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-4 transition-all duration-300 hover:border-[var(--primary)]/30 hover:bg-surface-secondary/50"
            {...itemProps}
          >
            <LogoItemDisplay item={item} showName={showNames} size="sm" />
          </Item>
        ))}
      </Container>
    </div>
  );
}

function LogoItemDisplay({
  item,
  showName,
  size = "md",
}: {
  item: LogoItem;
  showName: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  };

  const Wrapper = item.href ? "a" : "div";
  const wrapperProps = item.href
    ? {
        href: item.href,
        target: "_blank",
        rel: "noopener noreferrer",
        className:
          "flex flex-col items-center gap-2 transition-transform hover:scale-105",
      }
    : { className: "flex flex-col items-center gap-2" };

  return (
    <Wrapper {...wrapperProps}>
      {item.logo ? (
        <div
          className={`relative ${sizeClasses[size]} overflow-hidden rounded-lg bg-white/5 p-1.5`}
        >
          <Image
            src={item.logo}
            alt={`${item.name} logo`}
            fill
            className="object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
          />
        </div>
      ) : (
        <div
          className={`flex ${sizeClasses[size]} items-center justify-center rounded-lg bg-surface-secondary text-center`}
        >
          <span className="text-xs font-medium text-content-secondary">
            {item.name.charAt(0)}
          </span>
        </div>
      )}
      {showName && (
        <span className="text-center text-xs text-content-muted group-hover:text-content-secondary">
          {item.name}
        </span>
      )}
    </Wrapper>
  );
}

/**
 * Simple text-based logo list (for when no logos are available)
 */
export function LogoTextList({
  items,
  title,
  className = "",
}: {
  items: string[];
  title?: string;
  className?: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <div className={className}>
      {title && (
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          {title}
        </h3>
      )}
      <div className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="rounded-full border border-stroke-subtle bg-surface-secondary/50 px-3 py-1.5 text-sm text-content-secondary transition-colors hover:border-[var(--primary)]/30 hover:text-content"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
