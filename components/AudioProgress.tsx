"use client";

import { useRef, useCallback, type TouchEvent, type MouseEvent } from "react";

export interface AudioProgressProps {
  /** Current progress (0-100) */
  progress: number;
  /** Current time in seconds */
  currentTime: number;
  /** Total duration in seconds */
  duration: number;
  /** Callback when user seeks to a position */
  onSeek: (percentage: number) => void;
  /** Whether the progress bar is interactive */
  disabled?: boolean;
  /** Show time labels */
  showLabels?: boolean;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Custom class name */
  className?: string;
}

// Format time in mm:ss or h:mm:ss
function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return "0:00";

  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function AudioProgress({
  progress,
  currentTime,
  duration,
  onSeek,
  disabled = false,
  showLabels = true,
  size = "md",
  className = "",
}: AudioProgressProps) {
  const progressBarRef = useRef<HTMLDivElement>(null);

  const seekToPosition = useCallback(
    (clientX: number) => {
      if (disabled) return;
      const progressBar = progressBarRef.current;
      if (!progressBar) return;

      const rect = progressBar.getBoundingClientRect();
      const posX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, posX / rect.width));
      onSeek(percentage);
    },
    [disabled, onSeek],
  );

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    seekToPosition(e.clientX);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.touches.length > 0) {
      seekToPosition(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (e.touches.length > 0) {
      seekToPosition(e.touches[0].clientX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const step = 5; // 5% per keypress
    let newProgress = safeProgress;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        newProgress = Math.min(100, safeProgress + step);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        newProgress = Math.max(0, safeProgress - step);
        break;
      case "Home":
        newProgress = 0;
        break;
      case "End":
        newProgress = 100;
        break;
      default:
        return;
    }

    e.preventDefault();
    onSeek(newProgress / 100);
  };

  const sizeStyles = {
    sm: {
      trackHeight: "h-1",
      thumbSize: "h-3 w-3",
      thumbOffset: "-6px",
    },
    md: {
      trackHeight: "h-1.5",
      thumbSize: "h-4 w-4",
      thumbOffset: "-8px",
    },
    lg: {
      trackHeight: "h-2",
      thumbSize: "h-5 w-5",
      thumbOffset: "-10px",
    },
  };

  const styles = sizeStyles[size];
  const safeProgress = isNaN(progress)
    ? 0
    : Math.max(0, Math.min(100, progress));

  return (
    <div className={`w-full ${className}`}>
      {showLabels && (
        <div className="mb-2 flex items-center justify-between text-xs font-medium tabular-nums text-content-secondary">
          <span>{formatTime(currentTime)}</span>
          <span>{duration > 0 ? formatTime(duration) : "--:--"}</span>
        </div>
      )}

      <div
        ref={progressBarRef}
        className={`group/progress relative flex h-8 w-full items-center ${
          disabled ? "cursor-default" : "cursor-pointer"
        } touch-none`}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onKeyDown={handleKeyDown}
        role="slider"
        aria-label="Audio progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(safeProgress)}
        tabIndex={disabled ? -1 : 0}
      >
        {/* Track background */}
        <div
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-full bg-surface-tertiary transition-all ${styles.trackHeight} ${
            !disabled ? "group-hover/progress:h-2" : ""
          }`}
        >
          {/* Progress fill - uses theme primary color */}
          <div
            className="h-full origin-left rounded-full bg-[var(--primary)] transition-transform"
            style={{ transform: `scaleX(${safeProgress / 100})` }}
          />
        </div>

        {/* Thumb */}
        <div
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--primary)] shadow-lg transition-transform ${styles.thumbSize} ${
            !disabled ? "group-hover/progress:scale-110" : ""
          }`}
          style={{ left: `calc(${safeProgress}% + ${styles.thumbOffset})` }}
        />
      </div>
    </div>
  );
}

// Compact progress bar without labels (for mini player)
export function AudioProgressMini({
  progress,
  onSeek,
  disabled = false,
  className = "",
}: Pick<AudioProgressProps, "progress" | "onSeek" | "disabled" | "className">) {
  const progressBarRef = useRef<HTMLDivElement>(null);

  const seekToPosition = useCallback(
    (clientX: number) => {
      if (disabled) return;
      const progressBar = progressBarRef.current;
      if (!progressBar) return;

      const rect = progressBar.getBoundingClientRect();
      const posX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, posX / rect.width));
      onSeek(percentage);
    },
    [disabled, onSeek],
  );

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    seekToPosition(e.clientX);
  };

  const safeProgress = isNaN(progress)
    ? 0
    : Math.max(0, Math.min(100, progress));

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const step = 5;
    let newProgress = safeProgress;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        newProgress = Math.min(100, safeProgress + step);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        newProgress = Math.max(0, safeProgress - step);
        break;
      case "Home":
        newProgress = 0;
        break;
      case "End":
        newProgress = 100;
        break;
      default:
        return;
    }

    e.preventDefault();
    onSeek(newProgress / 100);
  };

  return (
    <div
      ref={progressBarRef}
      className={`h-1 w-full cursor-pointer rounded-full bg-surface-tertiary ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="slider"
      aria-label="Audio progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safeProgress)}
      tabIndex={disabled ? -1 : 0}
    >
      <div
        className="h-full origin-left rounded-full bg-[var(--primary)] transition-transform"
        style={{ transform: `scaleX(${safeProgress / 100})` }}
      />
    </div>
  );
}
