"use client";

import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

export interface ParallaxProps {
  children: ReactNode;
  /** Parallax speed multiplier. Positive = slower than scroll, negative = faster */
  speed?: number;
  /** Starting offset in pixels */
  offset?: number;
  /** Additional CSS classes */
  className?: string;
  /** Disable parallax effect */
  disabled?: boolean;
}

/**
 * Parallax scroll effect component
 * Moves content at a different rate than the page scroll
 * Respects prefers-reduced-motion preference
 */
export default function Parallax({
  children,
  speed = 0.5,
  offset = 0,
  className = "",
  disabled = false,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [offset - speed * 50, offset + speed * 50],
  );

  const smoothY = useSpring(y, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Disable parallax for reduced motion preference or explicit disable
  if (disabled || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div ref={ref} style={{ y: smoothY }} className={`relative ${className}`}>
      {children}
    </m.div>
  );
}

/**
 * Parallax container with multiple layers
 * Respects prefers-reduced-motion preference
 */
export interface ParallaxLayerProps {
  children: ReactNode;
  speed: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-speed * 10}%`, `${speed * 10}%`],
  );

  // Disable parallax for reduced motion preference
  if (prefersReducedMotion) {
    return <div className={`relative ${className}`}>{children}</div>;
  }

  return (
    <m.div ref={ref} style={{ y }} className={`relative ${className}`}>
      {children}
    </m.div>
  );
}
