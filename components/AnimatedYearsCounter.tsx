"use client";

import { useState, useEffect, useRef } from "react";
import { m, useInView } from "framer-motion";
import { Calendar, Briefcase } from "lucide-react";

interface AnimatedYearsCounterProps {
  /** Number of years to count to */
  years: number;
  /** Label text */
  label?: string;
  /** Animation duration in ms */
  duration?: number;
  /** Show icon */
  showIcon?: boolean;
  /** Icon variant */
  iconVariant?: "calendar" | "briefcase";
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Additional CSS classes */
  className?: string;
}

/**
 * AnimatedYearsCounter Component
 *
 * Displays a years of experience counter that animates from 0 to the target value
 * when it enters the viewport. Uses easing for smooth, natural-feeling animation.
 */
export default function AnimatedYearsCounter({
  years,
  label = "Years Active",
  duration = 2000,
  showIcon = true,
  iconVariant = "calendar",
  size = "md",
  className = "",
}: AnimatedYearsCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function for smooth animation (easeOutQuart)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * years));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, years, duration]);

  const sizeStyles = {
    sm: {
      container: "p-3",
      icon: "h-8 w-8",
      iconInner: "h-4 w-4",
      number: "text-2xl",
      label: "text-xs",
    },
    md: {
      container: "p-4",
      icon: "h-10 w-10",
      iconInner: "h-5 w-5",
      number: "text-3xl sm:text-4xl",
      label: "text-xs",
    },
    lg: {
      container: "p-5",
      icon: "h-12 w-12",
      iconInner: "h-6 w-6",
      number: "text-4xl sm:text-5xl",
      label: "text-sm",
    },
  };

  const styles = sizeStyles[size];
  const IconComponent = iconVariant === "calendar" ? Calendar : Briefcase;

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex items-center gap-3 rounded-xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 ${styles.container} ${className}`}
    >
      {showIcon && (
        <div
          className={`flex items-center justify-center rounded-lg bg-[var(--primary)]/10 ${styles.icon}`}
        >
          <IconComponent
            className={`text-[var(--primary)] ${styles.iconInner}`}
          />
        </div>
      )}
      <div>
        <p
          className={`font-medium uppercase tracking-wider text-[var(--primary)]/70 ${styles.label}`}
        >
          {label}
        </p>
        <p className={`font-bold text-[var(--primary)] ${styles.number}`}>
          <span className="font-mono tabular-nums">{count}</span>
          <span className="text-[0.7em]">+</span>
          <span className="ml-1 text-[0.5em] font-normal uppercase tracking-wide opacity-70">
            Years
          </span>
        </p>
      </div>
    </m.div>
  );
}

/**
 * Compact stat badge variant
 */
export function YearsStatBadge({
  years,
  className = "",
}: {
  years: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 2000, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * years));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [isInView, years]);

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-2 ${className}`}
    >
      <Calendar className="h-4 w-4 text-[var(--primary)]" />
      <span className="font-bold text-[var(--primary)]">
        <span className="font-mono tabular-nums">{count}</span>+ Years
      </span>
    </m.div>
  );
}
