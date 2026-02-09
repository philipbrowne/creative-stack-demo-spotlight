"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * MotionProvider - Wraps children with LazyMotion for optimized bundle size
 *
 * Uses domAnimation feature set which includes:
 * - Basic animations (opacity, scale, x, y, etc.)
 * - Transitions
 * - Variants
 * - Gestures (hover, tap, drag)
 *
 * This reduces the initial bundle size by ~50% compared to full framer-motion
 *
 * @example
 * ```tsx
 * <MotionProvider>
 *   <m.div animate={{ opacity: 1 }} />
 * </MotionProvider>
 * ```
 */
export default function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

/**
 * Re-export motion components for use with LazyMotion
 * Use `m` instead of `motion` when inside MotionProvider
 */
export { m } from "framer-motion";
