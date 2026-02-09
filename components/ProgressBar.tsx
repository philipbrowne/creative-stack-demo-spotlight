"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export interface ProgressBarProps {
  /** Color of the progress bar */
  color?: string;
  /** Height of the progress bar */
  height?: number;
  /** Position: top or bottom */
  position?: "top" | "bottom";
  /** Z-index for layering */
  zIndex?: number;
  /** Show percentage text */
  showPercentage?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Reading progress bar component
 * Shows scroll progress through the page content
 */
export default function ProgressBar({
  color,
  height = 3,
  position = "top",
  zIndex = 50,
  showPercentage = false,
  className = "",
}: ProgressBarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    if (showPercentage) {
      return scrollYProgress.on("change", (latest) => {
        setPercentage(Math.round(latest * 100));
      });
    }
  }, [scrollYProgress, showPercentage]);

  const positionClasses = position === "top" ? "top-0" : "bottom-0";

  return (
    <>
      <m.div
        className={`fixed left-0 right-0 origin-left ${positionClasses} ${className}`}
        style={{
          scaleX,
          height,
          zIndex,
          backgroundColor: color || "var(--color-primary, #3b82f6)",
        }}
      />
      {showPercentage && (
        <div
          className="fixed right-4 text-xs font-mono text-content/70"
          style={{
            [position]: height + 8,
            zIndex,
          }}
        >
          {percentage}%
        </div>
      )}
    </>
  );
}

/**
 * Circular progress indicator
 */
export interface CircularProgressProps {
  /** Progress value (0-100) */
  progress: number;
  /** Size of the circle */
  size?: number;
  /** Stroke width */
  strokeWidth?: number;
  /** Color of the progress */
  color?: string;
  /** Background color */
  bgColor?: string;
  /** Show percentage text */
  showPercentage?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function CircularProgress({
  progress,
  size = 48,
  strokeWidth = 4,
  color,
  bgColor = "rgba(255, 255, 255, 0.1)",
  showPercentage = true,
  className = "",
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <m.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color || "var(--color-primary, #3b82f6)"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      {showPercentage && (
        <span className="absolute text-xs font-medium">
          {Math.round(progress)}%
        </span>
      )}
    </div>
  );
}

/**
 * Linear progress bar (controlled)
 */
export interface LinearProgressProps {
  /** Progress value (0-100) */
  progress: number;
  /** Height of the bar */
  height?: number;
  /** Color of the progress */
  color?: string;
  /** Background color */
  bgColor?: string;
  /** Show rounded ends */
  rounded?: boolean;
  /** Animate on mount */
  animate?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function LinearProgress({
  progress,
  height = 4,
  color,
  bgColor = "rgba(255, 255, 255, 0.1)",
  rounded = true,
  animate = true,
  className = "",
}: LinearProgressProps) {
  return (
    <div
      className={`w-full overflow-hidden ${rounded ? "rounded-full" : ""} ${className}`}
      style={{ height, backgroundColor: bgColor }}
    >
      <m.div
        className={`h-full ${rounded ? "rounded-full" : ""}`}
        style={{ backgroundColor: color || "var(--color-primary, #3b82f6)" }}
        initial={animate ? { width: 0 } : { width: `${progress}%` }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
  );
}
