"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { m, useSpring, useMotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

export interface MagneticButtonProps {
  children: ReactNode;
  /** Magnetic pull strength (0-1) */
  strength?: number;
  /** Animation damping */
  damping?: number;
  /** Animation stiffness */
  stiffness?: number;
  /** Additional CSS classes */
  className?: string;
  /** Click handler */
  onClick?: () => void;
  /** Disable magnetic effect */
  disabled?: boolean;
  /** Render as a different element */
  as?: "button" | "div" | "a";
  /** Href for anchor element */
  href?: string;
}

/**
 * Magnetic button hover effect
 * Button content follows the cursor within the button bounds
 * Respects prefers-reduced-motion preference
 */
export default function MagneticButton({
  children,
  strength = 0.3,
  damping = 15,
  stiffness = 150,
  className = "",
  onClick,
  disabled = false,
  as = "button",
  href,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping, stiffness };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Disable magnetic effect when reduced motion is preferred
  const effectiveDisabled = disabled || prefersReducedMotion;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (effectiveDisabled || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseEnter = () => {
    if (!effectiveDisabled) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const Component = as === "a" ? m.a : as === "div" ? m.div : m.button;

  const commonProps = {
    ref: ref as React.RefObject<HTMLButtonElement>,
    onMouseMove: handleMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onClick,
    className: `relative inline-flex items-center justify-center ${className}`,
    style: prefersReducedMotion ? {} : { x: springX, y: springY },
    whileTap: effectiveDisabled ? undefined : { scale: 0.95 },
  };

  const elementProps = as === "a" ? { ...commonProps, href } : commonProps;

  return (
    <Component {...(elementProps as Record<string, unknown>)}>
      <m.span
        className="relative z-10"
        animate={{
          scale: isHovered && !effectiveDisabled ? 1.05 : 1,
        }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      >
        {children}
      </m.span>
    </Component>
  );
}

/**
 * Magnetic wrapper that can wrap any element
 * Respects prefers-reduced-motion preference
 */
export function MagneticWrapper({
  children,
  strength = 0.2,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 20, stiffness: 200 });
  const springY = useSpring(y, { damping: 20, stiffness: 200 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    // Skip magnetic effect when reduced motion is preferred
    if (!ref.current || prefersReducedMotion) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? {} : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </m.div>
  );
}
