"use client";

import { useState, type ReactNode } from "react";
import { m } from "framer-motion";
import { flipCard } from "@/lib/animations";

export interface FlipCardProps {
  /** Front side content */
  front: ReactNode;
  /** Back side content */
  back: ReactNode;
  /** Card width */
  width?: string | number;
  /** Card height */
  height?: string | number;
  /** Flip direction */
  direction?: "horizontal" | "vertical";
  /** Flip trigger */
  trigger?: "hover" | "click";
  /** Additional CSS classes for container */
  className?: string;
  /** Additional CSS classes for front */
  frontClassName?: string;
  /** Additional CSS classes for back */
  backClassName?: string;
  /** Controlled flip state */
  isFlipped?: boolean;
  /** Flip state change callback */
  onFlip?: (isFlipped: boolean) => void;
}

/**
 * 3D flip card component
 * Reveals back content on hover or click with 3D rotation
 */
export default function FlipCard({
  front,
  back,
  width = "100%",
  height = "300px",
  direction = "horizontal",
  trigger = "hover",
  className = "",
  frontClassName = "",
  backClassName = "",
  isFlipped: controlledFlipped,
  onFlip,
}: FlipCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);

  // Use controlled state if provided, otherwise use internal state
  const isFlipped =
    controlledFlipped !== undefined ? controlledFlipped : internalFlipped;

  const handleFlip = () => {
    if (trigger === "click") {
      const newState = !isFlipped;
      setInternalFlipped(newState);
      onFlip?.(newState);
    }
  };

  const handleHoverStart = () => {
    if (trigger === "hover") {
      setInternalFlipped(true);
      onFlip?.(true);
    }
  };

  const handleHoverEnd = () => {
    if (trigger === "hover") {
      setInternalFlipped(false);
      onFlip?.(false);
    }
  };

  return (
    <div
      className={`perspective-1000 ${className}`}
      style={{ width, height, perspective: "1000px" }}
    >
      <m.div
        className="relative h-full w-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        initial="front"
        animate={isFlipped ? "back" : "front"}
        variants={flipCard}
        onClick={handleFlip}
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
        whileHover={trigger === "click" ? { scale: 1.02 } : undefined}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Front Side */}
        <div
          className={`absolute inset-0 backface-hidden rounded-xl ${frontClassName}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          {front}
        </div>

        {/* Back Side */}
        <div
          className={`absolute inset-0 backface-hidden rounded-xl ${backClassName}`}
          style={{
            backfaceVisibility: "hidden",
            transform:
              direction === "horizontal"
                ? "rotateY(180deg)"
                : "rotateX(180deg)",
          }}
        >
          {back}
        </div>
      </m.div>
    </div>
  );
}

/**
 * Simple flip card with default styling
 */
export interface StyledFlipCardProps {
  /** Front title */
  title: string;
  /** Front subtitle */
  subtitle?: string;
  /** Front image URL */
  image?: string;
  /** Back content */
  description: string;
  /** Back action button text */
  actionText?: string;
  /** Action click handler */
  onAction?: () => void;
  /** Card dimensions */
  width?: string | number;
  height?: string | number;
  /** Additional CSS classes */
  className?: string;
}

export function StyledFlipCard({
  title,
  subtitle,
  image,
  description,
  actionText,
  onAction,
  width = 300,
  height = 400,
  className = "",
}: StyledFlipCardProps) {
  return (
    <FlipCard
      width={width}
      height={height}
      trigger="hover"
      className={className}
      front={
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary">
          {image && (
            <div
              className="h-1/2 bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
            />
          )}
          <div
            className={`flex flex-1 flex-col justify-center p-6 ${!image ? "h-full" : ""}`}
          >
            <h3 className="text-xl font-bold">{title}</h3>
            {subtitle && (
              <p className="mt-2 text-sm text-content-secondary">{subtitle}</p>
            )}
          </div>
        </div>
      }
      back={
        <div className="flex h-full flex-col justify-between rounded-xl border border-primary/30 bg-surface-secondary p-6">
          <p className="text-sm leading-relaxed text-content-secondary">
            {description}
          </p>
          {actionText && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAction?.();
              }}
              className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
            >
              {actionText}
            </button>
          )}
        </div>
      }
    />
  );
}

/**
 * Grid of flip cards
 */
export function FlipCardGrid({
  children,
  columns = { default: 1, sm: 2, md: 3, lg: 4 },
  gap = 6,
  className = "",
}: {
  children: ReactNode;
  columns?: { default?: number; sm?: number; md?: number; lg?: number };
  gap?: number;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-${gap} ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns.default || 1}, minmax(0, 1fr))`,
      }}
    >
      {children}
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
