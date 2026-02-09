"use client";

interface StatusProps {
  /** Current availability status */
  status: "available" | "limited" | "unavailable" | "busy";
  /** Custom status text (overrides default) */
  text?: string;
  /** Show pulsing indicator */
  showPulse?: boolean;
  /** Visual size */
  size?: "sm" | "md" | "lg";
  /** Additional class names */
  className?: string;
}

const statusConfig = {
  available: {
    color: "#22c55e",
    defaultText: "Available for new projects",
    bgClass: "bg-green-500/10",
    borderClass: "border-green-500/20",
  },
  limited: {
    color: "var(--primary)",
    defaultText: "Limited availability",
    bgClass: "bg-yellow-500/10",
    borderClass: "border-yellow-500/20",
  },
  busy: {
    color: "#f97316",
    defaultText: "Currently booked",
    bgClass: "bg-orange-500/10",
    borderClass: "border-orange-500/20",
  },
  unavailable: {
    color: "#ef4444",
    defaultText: "Not taking new projects",
    bgClass: "bg-red-500/10",
    borderClass: "border-red-500/20",
  },
};

const sizeStyles = {
  sm: {
    container: "px-3 py-1.5 text-xs",
    dot: "h-2 w-2",
  },
  md: {
    container: "px-4 py-2 text-sm",
    dot: "h-2.5 w-2.5",
  },
  lg: {
    container: "px-5 py-2.5 text-base",
    dot: "h-3 w-3",
  },
};

/**
 * Status Component
 * Displays availability status with visual indicator
 */
export default function Status({
  status,
  text,
  showPulse = true,
  size = "md",
  className = "",
}: StatusProps) {
  const config = statusConfig[status];
  const sizes = sizeStyles[size];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border ${config.bgClass} ${config.borderClass} ${sizes.container} ${className}`}
    >
      {/* Status dot with optional pulse */}
      <span className="relative flex">
        <span
          className={`${sizes.dot} rounded-full`}
          style={{ backgroundColor: config.color }}
        />
        {showPulse && status === "available" && (
          <span
            className={`absolute inline-flex ${sizes.dot} animate-ping rounded-full opacity-75`}
            style={{ backgroundColor: config.color }}
          />
        )}
      </span>

      {/* Status text */}
      <span className="font-medium text-content-secondary">
        {text || config.defaultText}
      </span>
    </div>
  );
}
