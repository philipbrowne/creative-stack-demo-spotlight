"use client";

import { m } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { useCountUp } from "@/lib/useAnimations";

export interface StatItem {
  /** The numeric value */
  value: number;
  /** Label for the stat */
  label: string;
  /** Suffix (e.g., "+", "%", "k") */
  suffix?: string;
  /** Prefix (e.g., "$", "#") */
  prefix?: string;
  /** Icon or emoji */
  icon?: string;
}

export interface StatsProps {
  /** Array of stat items */
  stats: StatItem[];
  /** Layout variant */
  variant?: "grid" | "inline" | "cards";
  /** Number of columns for grid layout */
  columns?: 2 | 3 | 4;
  /** Animate numbers counting up */
  animateNumbers?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Stats/Metrics Display Component
 * Shows key statistics with optional count-up animation
 */
export default function Stats({
  stats,
  variant = "grid",
  columns = 4,
  animateNumbers = true,
  className = "",
}: StatsProps) {
  if (!stats || stats.length === 0) {
    return null;
  }

  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
  };

  if (variant === "inline") {
    return (
      <div className={`flex flex-wrap items-center gap-8 ${className}`}>
        {stats.map((stat, index) => (
          <div key={`${stat.label}-${index}`} className="text-center">
            <StatValue stat={stat} animate={animateNumbers} />
            <p className="mt-1 text-sm text-content-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <m.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`grid gap-4 ${gridCols[columns]} ${className}`}
      >
        {stats.map((stat, index) => (
          <m.div
            key={`${stat.label}-${index}`}
            variants={staggerItem}
            className="rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-6 text-center"
          >
            {stat.icon && (
              <span className="mb-3 block text-2xl">{stat.icon}</span>
            )}
            <StatValue stat={stat} animate={animateNumbers} size="lg" />
            <p className="mt-2 text-sm text-content-muted">{stat.label}</p>
          </m.div>
        ))}
      </m.div>
    );
  }

  // Default grid
  return (
    <m.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`grid gap-6 ${gridCols[columns]} ${className}`}
    >
      {stats.map((stat, index) => (
        <m.div
          key={`${stat.label}-${index}`}
          variants={staggerItem}
          className="text-center"
        >
          <StatValue stat={stat} animate={animateNumbers} size="lg" />
          <p className="mt-2 text-sm text-content-secondary">{stat.label}</p>
        </m.div>
      ))}
    </m.div>
  );
}

/**
 * Individual stat value with optional animation
 */
function StatValue({
  stat,
  animate,
  size = "md",
}: {
  stat: StatItem;
  animate: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const { count } = useCountUp(stat.value, {
    duration: 2000,
    startOnView: animate,
  });

  const sizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-4xl md:text-5xl",
  };

  const displayValue = animate ? Math.round(count) : stat.value;

  return (
    <p className={`font-serif font-bold text-content ${sizeClasses[size]}`}>
      {stat.prefix}
      {displayValue.toLocaleString()}
      {stat.suffix}
    </p>
  );
}

// Re-export from utils for backward compatibility
export { calculateYearsActive } from "@/lib/utils";
import { calculateYearsActive } from "@/lib/utils";

/**
 * Years Active Stat Component
 * Automatically calculates years from start year to now
 */
export function YearsActiveStat({
  startYear,
  label = "Years Active",
  className = "",
}: {
  startYear: number;
  label?: string;
  className?: string;
}) {
  const years = calculateYearsActive(startYear);

  return (
    <div className={`text-center ${className}`}>
      <p className="font-serif text-4xl font-bold text-content md:text-5xl">
        {years}+
      </p>
      <p className="mt-2 text-sm text-content-secondary">{label}</p>
    </div>
  );
}

/**
 * Compact stat badge
 */
export function StatBadge({
  value,
  label,
  suffix,
  className = "",
}: {
  value: number | string;
  label: string;
  suffix?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-stroke-subtle bg-surface-secondary/50 px-4 py-2 ${className}`}
    >
      <span className="font-bold text-[var(--primary)]">
        {value}
        {suffix}
      </span>
      <span className="text-sm text-content-secondary">{label}</span>
    </div>
  );
}

/**
 * Quick stats row (e.g., for hero sections)
 */
export function QuickStats({
  items,
  className = "",
}: {
  items: { value: string | number; label: string }[];
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap justify-center gap-8 ${className}`}>
      {items.map((item, i) => (
        <div key={i} className="text-center">
          <p className="text-2xl font-bold text-content">{item.value}</p>
          <p className="text-xs uppercase tracking-wider text-content-muted">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
