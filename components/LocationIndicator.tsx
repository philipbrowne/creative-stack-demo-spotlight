"use client";

import { siteConfig } from "@/config/site";

interface LocationIndicatorProps {
  location?: string;
  showPulse?: boolean;
  className?: string;
}

export default function LocationIndicator({
  location = siteConfig.location,
  showPulse = true,
  className = "",
}: LocationIndicatorProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {/* Location pin with optional pulse */}
      <span className="relative flex items-center justify-center">
        {showPulse && (
          <span className="absolute h-3 w-3 animate-ping rounded-full bg-[var(--primary)]/40" />
        )}
        <svg
          className="relative h-4 w-4 text-[var(--primary)]"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fillRule="evenodd"
            d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      <span className="text-sm text-content-secondary">{location}</span>
    </div>
  );
}
