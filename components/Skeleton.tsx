"use client";

import { cn } from "@/lib/utils";

/**
 * Aspect ratio presets for image skeletons
 */
const aspectRatioMap = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  ultrawide: "aspect-[21/9]",
} as const;

type AspectRatio = keyof typeof aspectRatioMap;

export interface SkeletonProps {
  /**
   * The variant determines the skeleton's shape and default styling
   * - text: Single line text placeholder (h-4)
   * - title: Heading placeholder (h-8)
   * - avatar: Circular skeleton
   * - image: Rectangular with aspect ratio support
   * - card: Full card skeleton with image and content
   */
  variant?: "text" | "title" | "avatar" | "image" | "card";

  /**
   * Aspect ratio for image variant
   * @default "video"
   */
  aspectRatio?: AspectRatio;

  /**
   * Size for avatar variant (in pixels or tailwind class)
   * @default 48
   */
  size?: number | string;

  /**
   * Enable shimmer animation
   * @default true
   */
  shimmer?: boolean;

  /**
   * Animation delay in seconds (useful for staggered loading)
   */
  delay?: number;

  /**
   * Number of text lines for card variant
   * @default 2
   */
  lines?: number;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Unified Skeleton component for loading states
 *
 * @example
 * // Text placeholder
 * <Skeleton variant="text" className="w-32" />
 *
 * // Title/heading placeholder
 * <Skeleton variant="title" className="w-64" />
 *
 * // Avatar placeholder
 * <Skeleton variant="avatar" size={64} />
 *
 * // Image with aspect ratio
 * <Skeleton variant="image" aspectRatio="video" />
 *
 * // Full card skeleton
 * <Skeleton variant="card" />
 */
export function Skeleton({
  variant = "text",
  aspectRatio = "video",
  size = 48,
  shimmer = true,
  delay = 0,
  lines = 2,
  className,
}: SkeletonProps) {
  // Base skeleton styles using CSS variables for theming
  const baseStyles = cn(
    "relative overflow-hidden",
    "bg-[var(--bg-secondary)]",
    "before:absolute before:inset-0",
    shimmer && [
      "before:-translate-x-full",
      "before:animate-shimmer",
      "before:bg-gradient-to-r",
      "before:from-transparent",
      "before:via-white/[0.08]",
      "before:to-transparent",
    ],
  );

  const shimmerStyle = delay > 0 ? { animationDelay: `${delay}s` } : undefined;

  switch (variant) {
    case "text":
      return (
        <div
          className={cn(baseStyles, "h-4 w-full rounded", className)}
          style={shimmerStyle}
          aria-hidden="true"
        />
      );

    case "title":
      return (
        <div
          className={cn(baseStyles, "h-8 w-full rounded-md", className)}
          style={shimmerStyle}
          aria-hidden="true"
        />
      );

    case "avatar":
      return (
        <div
          className={cn(baseStyles, "rounded-full flex-shrink-0", className)}
          style={{
            width: typeof size === "number" ? `${size}px` : size,
            height: typeof size === "number" ? `${size}px` : size,
            ...shimmerStyle,
          }}
          aria-hidden="true"
        />
      );

    case "image":
      return (
        <div
          className={cn(
            baseStyles,
            "w-full rounded-lg border border-[var(--border-subtle)]",
            aspectRatioMap[aspectRatio],
            className,
          )}
          style={shimmerStyle}
          aria-hidden="true"
        />
      );

    case "card":
      return (
        <div
          className={cn(
            "overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-surface-secondary",
            className,
          )}
          aria-hidden="true"
        >
          {/* Card image skeleton */}
          <div
            className={cn(baseStyles, "w-full", aspectRatioMap.video)}
            style={shimmerStyle}
          />
          {/* Card content skeleton */}
          <div className="p-4 space-y-3">
            {/* Title line */}
            <div
              className={cn(baseStyles, "h-5 w-3/4 rounded")}
              style={
                delay > 0 ? { animationDelay: `${delay + 0.1}s` } : undefined
              }
            />
            {/* Description lines */}
            {Array.from({ length: lines }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  baseStyles,
                  "h-4 rounded",
                  i === lines - 1 ? "w-1/2" : "w-full",
                )}
                style={
                  delay > 0
                    ? { animationDelay: `${delay + 0.1 * (i + 2)}s` }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div
          className={cn(baseStyles, "h-4 w-full rounded", className)}
          style={shimmerStyle}
          aria-hidden="true"
        />
      );
  }
}

/**
 * Skeleton group for multiple text lines
 */
export interface SkeletonTextProps {
  /** Number of lines */
  lines?: number;
  /** Enable shimmer animation */
  shimmer?: boolean;
  /** Animation delay offset */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
}

export function SkeletonText({
  lines = 3,
  shimmer = true,
  delay = 0,
  className,
}: SkeletonTextProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          shimmer={shimmer}
          delay={delay + i * 0.05}
          className={i === lines - 1 ? "w-3/5" : "w-full"}
        />
      ))}
    </div>
  );
}

/**
 * Skeleton group for a grid of cards
 */
export interface SkeletonGridProps {
  /** Number of skeleton cards */
  count?: number;
  /** Grid columns configuration */
  columns?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
  /** Aspect ratio for image skeletons */
  aspectRatio?: AspectRatio;
  /** Additional CSS classes */
  className?: string;
}

export function SkeletonGrid({
  count = 6,
  columns = { default: 1, sm: 2, md: 3, lg: 4 },
  aspectRatio = "video",
  className,
}: SkeletonGridProps) {
  const gridColsClass = cn(
    columns.default === 1 && "grid-cols-1",
    columns.default === 2 && "grid-cols-2",
    columns.default === 3 && "grid-cols-3",
    columns.default === 4 && "grid-cols-4",
    columns.sm === 2 && "sm:grid-cols-2",
    columns.sm === 3 && "sm:grid-cols-3",
    columns.sm === 4 && "sm:grid-cols-4",
    columns.md === 2 && "md:grid-cols-2",
    columns.md === 3 && "md:grid-cols-3",
    columns.md === 4 && "md:grid-cols-4",
    columns.lg === 2 && "lg:grid-cols-2",
    columns.lg === 3 && "lg:grid-cols-3",
    columns.lg === 4 && "lg:grid-cols-4",
  );

  return (
    <div className={cn("grid gap-4", gridColsClass, className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-surface-secondary"
        >
          <Skeleton
            variant="image"
            aspectRatio={aspectRatio}
            delay={i * 0.1}
            className="rounded-none border-0"
          />
          <div className="p-4 space-y-3">
            <Skeleton variant="text" className="w-3/4" delay={i * 0.1 + 0.05} />
            <Skeleton variant="text" className="w-1/2" delay={i * 0.1 + 0.1} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Skeleton;
