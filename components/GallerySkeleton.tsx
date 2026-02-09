"use client";

export interface GallerySkeletonProps {
  /** Number of skeleton items to show */
  count?: number;
  /** Grid columns on different breakpoints */
  columns?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
  /** Aspect ratio for skeleton items */
  aspectRatio?: "square" | "video" | "portrait" | "landscape";
  /** Show shimmer animation */
  shimmer?: boolean;
  /** Additional CSS classes */
  className?: string;
}

const aspectRatioClasses = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
};

/**
 * Gallery skeleton loader component
 * Displays animated placeholder cards while gallery content loads
 */
export default function GallerySkeleton({
  count = 6,
  columns = { default: 1, sm: 2, md: 3, lg: 4 },
  aspectRatio = "square",
  shimmer = true,
  className = "",
}: GallerySkeletonProps) {
  return (
    <div
      className={`grid gap-4 ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns.default || 1}, minmax(0, 1fr))`,
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard
          key={index}
          aspectRatio={aspectRatio}
          shimmer={shimmer}
          delay={index * 0.1}
        />
      ))}
      <style jsx>{`
        @media (min-width: 640px) {
          div {
            grid-template-columns: repeat(${columns.sm || 2}, minmax(0, 1fr));
          }
        }
        @media (min-width: 768px) {
          div {
            grid-template-columns: repeat(${columns.md || 3}, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          div {
            grid-template-columns: repeat(${columns.lg || 4}, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
}

interface SkeletonCardProps {
  aspectRatio: keyof typeof aspectRatioClasses;
  shimmer: boolean;
  delay?: number;
}

function SkeletonCard({ aspectRatio, shimmer, delay = 0 }: SkeletonCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary ${aspectRatioClasses[aspectRatio]}`}
    >
      {shimmer && (
        <div
          className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent"
          style={{ animationDelay: `${delay}s` }}
        />
      )}

      {/* Caption placeholder */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="h-4 w-3/4 rounded bg-surface-tertiary" />
        <div className="mt-2 h-3 w-1/2 rounded bg-surface-tertiary/50" />
      </div>
    </div>
  );
}

/**
 * Single skeleton item for custom layouts
 */
export interface SkeletonProps {
  /** Width - number or CSS value */
  width?: string | number;
  /** Height - number or CSS value */
  height?: string | number;
  /** Border radius */
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  /** Show shimmer animation */
  shimmer?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function Skeleton({
  width,
  height,
  rounded = "md",
  shimmer = true,
  className = "",
}: SkeletonProps) {
  const roundedClasses = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    full: "rounded-full",
  };

  return (
    <div
      className={`relative overflow-hidden bg-surface-tertiary/50 ${roundedClasses[rounded]} ${className}`}
      style={{ width, height }}
    >
      {shimmer && (
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      )}
    </div>
  );
}

/**
 * Text skeleton with multiple lines
 */
export function TextSkeleton({
  lines = 3,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={16}
          width={i === lines - 1 ? "60%" : "100%"}
          rounded="sm"
        />
      ))}
    </div>
  );
}

/**
 * Card skeleton with image and content
 */
export function CardSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary ${className}`}
    >
      <Skeleton height={200} rounded="none" />
      <div className="p-4 space-y-3">
        <Skeleton height={20} width="70%" />
        <TextSkeleton lines={2} />
      </div>
    </div>
  );
}
