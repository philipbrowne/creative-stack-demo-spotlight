/**
 * Animation Components Library
 * Ready-to-use React components with built-in animations
 */

"use client";

import React, { forwardRef, useCallback, useMemo } from "react";
import { m, AnimatePresence, type HTMLMotionProps } from "framer-motion";
import {
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  staggerItem,
  cardLift,
  easings,
} from "@/lib/animations";
import {
  useScrollInView,
  useReducedMotion,
  useMagnetic,
  useRipple,
} from "@/lib/useAnimations";

// ============================================================================
// FADE IN COMPONENT
// ============================================================================

interface FadeInProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  threshold?: number;
  triggerOnce?: boolean;
}

export const FadeIn = forwardRef<HTMLDivElement, FadeInProps>(
  (
    {
      children,
      className,
      direction = "up",
      delay = 0,
      duration = 0.6,
      threshold = 0.3,
      triggerOnce = true,
      ...props
    },
    forwardedRef,
  ) => {
    const { ref: scrollRef, isInView } = useScrollInView({
      threshold,
      triggerOnce,
    });
    const prefersReducedMotion = useReducedMotion();

    const variants = {
      up: fadeInUp,
      down: fadeInDown,
      left: fadeInLeft,
      right: fadeInRight,
      none: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      },
    };

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        if (scrollRef && typeof scrollRef === "object") {
          (scrollRef as React.MutableRefObject<HTMLDivElement | null>).current =
            node;
        }
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [scrollRef, forwardedRef],
    );

    if (prefersReducedMotion) {
      return (
        <div ref={forwardedRef} className={className}>
          {children}
        </div>
      );
    }

    return (
      <m.div
        ref={setRefs}
        className={className}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={variants[direction]}
        transition={{ delay, duration, ease: easings.smoothOut }}
        {...props}
      >
        {children}
      </m.div>
    );
  },
);

FadeIn.displayName = "FadeIn";

// ============================================================================
// SPLIT TEXT (WORD-BY-WORD REVEAL)
// ============================================================================

interface SplitTextProps {
  children: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  threshold?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export function SplitText({
  children,
  className,
  wordClassName,
  delay = 0,
  staggerDelay = 0.05,
  duration = 0.5,
  threshold = 0.3,
  as: Component = "div",
}: SplitTextProps) {
  const { ref, isInView } = useScrollInView({ threshold, triggerOnce: true });
  const prefersReducedMotion = useReducedMotion();

  const words = useMemo(() => children.split(" "), [children]);

  if (prefersReducedMotion) {
    return <Component className={className}>{children}</Component>;
  }

  const MotionComponent = m[Component];

  return (
    <MotionComponent
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <m.span
          key={index}
          className={`inline-block ${wordClassName || ""}`}
          variants={{
            hidden: { opacity: 0, y: 20, rotateX: -90 },
            visible: {
              opacity: 1,
              y: 0,
              rotateX: 0,
              transition: {
                duration,
                ease: easings.snappyOut,
              },
            },
          }}
          style={{ transformOrigin: "bottom" }}
        >
          {word}
          {index < words.length - 1 && "\u00A0"}
        </m.span>
      ))}
    </MotionComponent>
  );
}

// ============================================================================
// CURTAIN REVEAL (IMAGE REVEAL)
// ============================================================================

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  duration?: number;
  curtainColor?: string;
  threshold?: number;
}

export function CurtainReveal({
  children,
  className,
  direction = "left",
  delay = 0,
  duration = 0.8,
  curtainColor = "var(--primary)",
  threshold = 0.3,
}: CurtainRevealProps) {
  const { ref, isInView } = useScrollInView({ threshold, triggerOnce: true });
  const prefersReducedMotion = useReducedMotion();

  const curtainVariants = {
    left: {
      hidden: { scaleX: 1, originX: 0 },
      visible: { scaleX: 0, originX: 1 },
    },
    right: {
      hidden: { scaleX: 1, originX: 1 },
      visible: { scaleX: 0, originX: 0 },
    },
    up: {
      hidden: { scaleY: 1, originY: 0 },
      visible: { scaleY: 0, originY: 1 },
    },
    down: {
      hidden: { scaleY: 1, originY: 1 },
      visible: { scaleY: 0, originY: 0 },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: delay + duration * 0.5,
        duration: duration * 0.5,
        ease: easings.smoothOut,
      },
    },
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      ref={ref}
      className={`relative overflow-hidden ${className || ""}`}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {/* Curtain overlay */}
      <m.div
        className="absolute inset-0 z-10"
        style={{ backgroundColor: curtainColor }}
        variants={curtainVariants[direction]}
        transition={{
          delay,
          duration,
          ease: easings.smooth,
        }}
      />
      {/* Content */}
      <m.div variants={contentVariants}>{children}</m.div>
    </m.div>
  );
}

// ============================================================================
// STAGGERED CONTAINER
// ============================================================================

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  staggerDelay?: number;
  delayChildren?: number;
  threshold?: number;
  triggerOnce?: boolean;
}

export const StaggerContainer = forwardRef<
  HTMLDivElement,
  StaggerContainerProps
>(
  (
    {
      children,
      className,
      staggerDelay = 0.1,
      delayChildren = 0,
      threshold = 0.2,
      triggerOnce = true,
      ...props
    },
    forwardedRef,
  ) => {
    const { ref: scrollRef, isInView } = useScrollInView({
      threshold,
      triggerOnce,
    });

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        if (scrollRef && typeof scrollRef === "object") {
          (scrollRef as React.MutableRefObject<HTMLDivElement | null>).current =
            node;
        }
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [scrollRef, forwardedRef],
    );

    return (
      <m.div
        ref={setRefs}
        className={className}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer(staggerDelay, delayChildren)}
        {...props}
      >
        {children}
      </m.div>
    );
  },
);

StaggerContainer.displayName = "StaggerContainer";

// ============================================================================
// STAGGERED ITEM
// ============================================================================

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  variant?: "fade" | "scale" | "slide";
}

export const StaggerItem = forwardRef<HTMLDivElement, StaggerItemProps>(
  ({ children, className, variant = "fade", ...props }, ref) => {
    const variants = {
      fade: staggerItem,
      scale: {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.4, ease: easings.snappyOut },
        },
      },
      slide: {
        hidden: { opacity: 0, x: -30 },
        visible: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.5, ease: easings.smoothOut },
        },
      },
    };

    return (
      <m.div
        ref={ref}
        className={className}
        variants={variants[variant]}
        {...props}
      >
        {children}
      </m.div>
    );
  },
);

StaggerItem.displayName = "StaggerItem";

// ============================================================================
// MAGNETIC BUTTON
// ============================================================================

interface MagneticButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragOver"
  | "onDragEnter"
  | "onDragLeave"
  | "onDragCapture"
  | "onDragEndCapture"
  | "onDragEnterCapture"
  | "onDragExitCapture"
  | "onDragLeaveCapture"
  | "onDragOverCapture"
  | "onDragStartCapture"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
> {
  children: React.ReactNode;
  strength?: number;
  radius?: number;
}

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  radius = 200,
  ...props
}: MagneticButtonProps) {
  const { ref, x, y } = useMagnetic({ strength, radius });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <button className={className} {...props}>
        {children}
      </button>
    );
  }

  return (
    <m.div ref={ref} style={{ x, y }} className="inline-block">
      <m.button
        className={className}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2, ease: easings.snappy }}
        {...props}
      >
        {children}
      </m.button>
    </m.div>
  );
}

// ============================================================================
// RIPPLE BUTTON
// ============================================================================

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  rippleColor?: string;
}

export function RippleButton({
  children,
  className,
  rippleColor = "rgba(255, 255, 255, 0.3)",
  onClick,
  ...props
}: RippleButtonProps) {
  const { ripples, addRipple } = useRipple();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    addRipple(e);
    onClick?.(e);
  };

  return (
    <button
      className={`relative overflow-hidden ${className || ""}`}
      onClick={handleClick}
      {...props}
    >
      {children}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <m.span
            key={ripple.id}
            className="pointer-events-none absolute rounded-full"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
              backgroundColor: rippleColor,
            }}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </button>
  );
}

// ============================================================================
// ANIMATED CARD
// ============================================================================

interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  lift?: boolean;
  hoverScale?: number;
}

export const AnimatedCard = forwardRef<HTMLDivElement, AnimatedCardProps>(
  ({ children, className, lift = true, hoverScale = 1.02, ...props }, ref) => {
    return (
      <m.div
        ref={ref}
        className={className}
        initial="idle"
        whileHover="hover"
        whileTap={{ scale: 0.98 }}
        variants={
          lift
            ? cardLift
            : {
                idle: { scale: 1 },
                hover: { scale: hoverScale },
              }
        }
        {...props}
      >
        {children}
      </m.div>
    );
  },
);

AnimatedCard.displayName = "AnimatedCard";

// ============================================================================
// ZOOM IMAGE
// ============================================================================

interface ZoomImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  zoomScale?: number;
}

export function ZoomImage({
  src,
  alt,
  className,
  containerClassName,
  zoomScale = 1.1,
}: ZoomImageProps) {
  return (
    <m.div
      className={`overflow-hidden ${containerClassName || ""}`}
      initial="idle"
      whileHover="hover"
    >
      <m.img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${className || ""}`}
        variants={{
          idle: { scale: 1 },
          hover: {
            scale: zoomScale,
            transition: { duration: 0.5, ease: easings.smooth },
          },
        }}
      />
    </m.div>
  );
}

// ============================================================================
// PAGE LOADER SKELETON
// ============================================================================

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className,
  variant = "rectangular",
  width,
  height,
}: SkeletonProps) {
  const variantClasses = {
    text: "rounded",
    circular: "rounded-full",
    rectangular: "rounded-md",
  };

  return (
    <div
      className={`animate-shimmer relative overflow-hidden bg-white/5 ${variantClasses[variant]} ${className || ""}`}
      style={{ width, height }}
    />
  );
}

// ============================================================================
// EXPORTS
// ============================================================================

export type {
  FadeInProps,
  SplitTextProps,
  CurtainRevealProps,
  StaggerContainerProps,
  StaggerItemProps,
  MagneticButtonProps,
  RippleButtonProps,
  AnimatedCardProps,
  ZoomImageProps,
  SkeletonProps,
};
