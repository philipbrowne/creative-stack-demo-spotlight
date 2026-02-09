"use client";

import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface UseCountUpOptions {
  /** Animation duration in ms */
  duration?: number;
  /** Delay before starting in ms */
  delay?: number;
  /** Only start when element is in view */
  startOnView?: boolean;
  /** Custom number formatter */
  formatter?: (value: number) => string;
}

/**
 * Hook for animated counting from 0 to a target value
 */
export function useCountUp(endValue: number, options: UseCountUpOptions = {}) {
  const { duration = 2000, delay = 0, startOnView = true, formatter } = options;
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (startOnView && !isInView) return;
    if (hasStarted) return;

    const startTime = Date.now() + delay;
    setHasStarted(true);

    const animate = () => {
      const now = Date.now();
      if (now < startTime) {
        requestAnimationFrame(animate);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad for natural deceleration
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const currentValue = Math.round(endValue * easeProgress);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [endValue, duration, delay, startOnView, isInView, hasStarted]);

  const displayValue = formatter ? formatter(count) : count.toLocaleString();

  return { ref, count, displayValue };
}

interface CountUpProps {
  /** Target number to count to */
  end: number;
  /** Animation duration in ms */
  duration?: number;
  /** Text to show before the number */
  prefix?: string;
  /** Text to show after the number */
  suffix?: string;
  /** Additional CSS classes */
  className?: string;
  /** Custom formatter function */
  formatter?: (value: number) => string;
}

/**
 * Animated counter component
 */
export function CountUp({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  className = "",
  formatter,
}: CountUpProps) {
  const { ref, displayValue } = useCountUp(end, { duration, formatter });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

interface StatCardProps {
  /** The number value */
  value: number;
  /** Label describing the stat */
  label: string;
  /** Prefix (e.g., "$", "+") */
  prefix?: string;
  /** Suffix (e.g., "+", "k", "%") */
  suffix?: string;
  /** Animation duration */
  duration?: number;
  /** Optional icon */
  icon?: React.ReactNode;
}

/**
 * Stats card with animated counter
 */
export function StatCard({
  value,
  label,
  prefix = "",
  suffix = "",
  duration = 2000,
  icon,
}: StatCardProps) {
  return (
    <div className="group flex flex-col items-center rounded-2xl border border-stroke-subtle bg-gradient-to-b from-surface-secondary/50 to-transparent p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/30">
      {icon && (
        <div className="mb-4 text-[var(--primary)] transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      )}
      <div className="mb-2 font-serif text-4xl font-bold text-content md:text-5xl">
        <CountUp
          end={value}
          duration={duration}
          prefix={prefix}
          suffix={suffix}
        />
      </div>
      <div className="text-sm uppercase tracking-wider text-content-secondary">
        {label}
      </div>
    </div>
  );
}

interface StatsGridProps {
  stats: StatCardProps[];
  className?: string;
}

/**
 * Grid of animated stat cards
 */
export function StatsGrid({ stats, className = "" }: StatsGridProps) {
  return (
    <div
      className={`grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 ${className}`}
    >
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} duration={2000 + index * 200} />
      ))}
    </div>
  );
}

export default CountUp;
