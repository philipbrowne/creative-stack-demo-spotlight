"use client";

import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface EventCountdownProps {
  /** Target date for the countdown */
  targetDate: Date | string;
  /** Event title to display */
  title?: string;
  /** Callback when countdown reaches zero */
  onComplete?: () => void;
  /** Show seconds (can be disabled for less visual noise) */
  showSeconds?: boolean;
  /** Compact mode for smaller displays */
  compact?: boolean;
  /** Custom class name */
  className?: string;
}

/**
 * EventCountdown Component
 * Displays a countdown timer to an event date
 */
export default function EventCountdown({
  targetDate,
  title,
  onComplete,
  showSeconds = true,
  compact = false,
  className = "",
}: EventCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setIsComplete(true);
        onComplete?.();
        return null;
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const interval = setInterval(() => {
      const time = calculateTimeLeft();
      setTimeLeft(time);
      if (!time) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate, onComplete]);

  if (isComplete) {
    return (
      <div className={`text-center ${className}`}>
        {title && (
          <p className="mb-2 text-sm font-medium text-content-secondary">
            {title}
          </p>
        )}
        <p className="text-lg font-semibold text-[var(--primary)]">
          Event Started!
        </p>
      </div>
    );
  }

  if (!timeLeft) {
    return null;
  }

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div
      className={`flex flex-col items-center ${compact ? "px-2" : "px-3 sm:px-4"}`}
    >
      <span
        className={`font-mono font-bold tabular-nums text-content ${
          compact ? "text-xl" : "text-2xl sm:text-4xl"
        }`}
      >
        {String(value).padStart(2, "0")}
      </span>
      <span
        className={`text-content-muted ${compact ? "text-[10px]" : "text-xs"} uppercase tracking-wider`}
      >
        {label}
      </span>
    </div>
  );

  const Separator = () => (
    <span
      className={`font-bold text-content-muted ${compact ? "text-lg" : "text-2xl sm:text-4xl"}`}
    >
      :
    </span>
  );

  return (
    <div className={`text-center ${className}`}>
      {title && (
        <p
          className={`mb-3 font-medium text-content-secondary ${compact ? "text-xs" : "text-sm"}`}
        >
          {title}
        </p>
      )}
      <div
        className={`inline-flex items-center rounded-xl border border-stroke bg-surface-secondary ${
          compact ? "px-3 py-2" : "px-4 py-3 sm:px-6 sm:py-4"
        }`}
      >
        <TimeBlock value={timeLeft.days} label="Days" />
        <Separator />
        <TimeBlock value={timeLeft.hours} label="Hours" />
        <Separator />
        <TimeBlock value={timeLeft.minutes} label="Min" />
        {showSeconds && (
          <>
            <Separator />
            <TimeBlock value={timeLeft.seconds} label="Sec" />
          </>
        )}
      </div>
    </div>
  );
}
