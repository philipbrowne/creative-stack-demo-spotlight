"use client";

import { m } from "framer-motion";

export interface MenuToggleProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
  size?: number;
  color?: string;
  ariaLabel?: string;
}

/**
 * Animated hamburger menu toggle with morph animation
 * Transforms between hamburger (3 lines) and X (close) icons
 */
export default function MenuToggle({
  isOpen,
  onClick,
  className = "",
  size = 24,
  color = "currentColor",
  ariaLabel,
}: MenuToggleProps) {
  const lineWidth = size;
  const lineHeight = 1.5;
  const gap = 6;

  const topLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: gap + lineHeight / 2 },
  };

  const middleLineVariants = {
    closed: { opacity: 1, scaleX: 1 },
    open: { opacity: 0, scaleX: 0 },
  };

  const bottomLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -(gap + lineHeight / 2) },
  };

  const transition = {
    duration: 0.3,
    ease: [0.4, 0, 0.2, 1],
  };

  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center justify-center rounded-lg p-2 transition-colors hover:bg-white/10 ${className}`}
      aria-expanded={isOpen}
      aria-label={ariaLabel || (isOpen ? "Close menu" : "Open menu")}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        style={{ overflow: "visible" }}
      >
        {/* Top line */}
        <m.rect
          x={0}
          y={(size - lineHeight) / 2 - gap - lineHeight / 2}
          width={lineWidth}
          height={lineHeight}
          rx={1}
          fill={color}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          variants={topLineVariants}
          transition={transition}
          style={{ transformOrigin: "center" }}
        />

        {/* Middle line */}
        <m.rect
          x={0}
          y={(size - lineHeight) / 2}
          width={lineWidth}
          height={lineHeight}
          rx={1}
          fill={color}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          variants={middleLineVariants}
          transition={transition}
        />

        {/* Bottom line */}
        <m.rect
          x={0}
          y={(size - lineHeight) / 2 + gap + lineHeight / 2}
          width={lineWidth}
          height={lineHeight}
          rx={1}
          fill={color}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          variants={bottomLineVariants}
          transition={transition}
          style={{ transformOrigin: "center" }}
        />
      </svg>
    </button>
  );
}

/**
 * Simple CSS-based menu toggle (no Framer Motion dependency)
 */
export function MenuToggleCSS({
  isOpen,
  onClick,
  className = "",
}: Omit<MenuToggleProps, "size" | "color" | "ariaLabel">) {
  return (
    <button
      onClick={onClick}
      className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-white/10 ${className}`}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <div className="relative h-5 w-6">
        <span
          className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
            isOpen ? "top-2.5 rotate-45" : "top-0.5"
          }`}
        />
        <span
          className={`absolute left-0 top-2.5 block h-0.5 w-6 bg-current transition-all duration-300 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
            isOpen ? "top-2.5 -rotate-45" : "top-[18px]"
          }`}
        />
      </div>
    </button>
  );
}
