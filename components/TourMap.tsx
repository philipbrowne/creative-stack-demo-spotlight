"use client";

import { useState, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";

interface TourStop {
  /** Unique identifier */
  id: string;
  /** City name */
  city: string;
  /** Venue name */
  venue: string;
  /** Date string */
  date: string;
  /** Country/region */
  country?: string;
  /** X position as percentage (0-100) */
  x: number;
  /** Y position as percentage (0-100) */
  y: number;
  /** Whether this is a past event */
  isPast?: boolean;
  /** Ticket/event link */
  href?: string;
  /** Status: upcoming, sold-out, cancelled */
  status?: "upcoming" | "sold-out" | "cancelled";
}

interface TourMapProps {
  /** Array of tour stops */
  stops: TourStop[];
  /** Map background image URL */
  mapImage?: string;
  /** Show connecting lines between stops */
  showConnections?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Title above the map */
  title?: string;
}

/**
 * Interactive Tour Map Component
 * Displays tour stops on a map with hover interactions
 */
export function TourMap({
  stops,
  mapImage,
  showConnections = true,
  className = "",
  title,
}: TourMapProps) {
  const [activeStop, setActiveStop] = useState<TourStop | null>(null);
  const [hoveredStop, setHoveredStop] = useState<string | null>(null);

  const handleStopClick = useCallback(
    (stop: TourStop) => {
      setActiveStop(activeStop?.id === stop.id ? null : stop);
    },
    [activeStop],
  );

  // Sort stops by date for connection lines
  const sortedStops = [...stops].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  return (
    <div className={`relative ${className}`}>
      {title && (
        <h3 className="mb-6 text-center font-serif text-2xl text-content">
          {title}
        </h3>
      )}

      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-stroke-subtle bg-surface-secondary/50">
        {/* Map background - using plain img for external map URLs */}
        {mapImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mapImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-surface-secondary to-surface" />
        )}

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, white 1px, transparent 1px),
              linear-gradient(to bottom, white 1px, transparent 1px)
            `,
            backgroundSize: "10% 10%",
          }}
        />

        {/* Connection lines */}
        {showConnections && (
          <svg className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient
                id="lineGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  stopColor="var(--primary)"
                  stopOpacity="0.3"
                />
                <stop
                  offset="100%"
                  stopColor="var(--primary)"
                  stopOpacity="0.1"
                />
              </linearGradient>
            </defs>
            {sortedStops.slice(0, -1).map((stop, index) => {
              const nextStop = sortedStops[index + 1];
              return (
                <m.line
                  key={`${stop.id}-${nextStop.id}`}
                  x1={`${stop.x}%`}
                  y1={`${stop.y}%`}
                  x2={`${nextStop.x}%`}
                  y2={`${nextStop.y}%`}
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                />
              );
            })}
          </svg>
        )}

        {/* Tour stops */}
        {stops.map((stop, index) => (
          <TourStopMarker
            key={stop.id}
            stop={stop}
            index={index}
            isActive={activeStop?.id === stop.id}
            isHovered={hoveredStop === stop.id}
            onClick={() => handleStopClick(stop)}
            onHover={(isHovering) =>
              setHoveredStop(isHovering ? stop.id : null)
            }
          />
        ))}

        {/* Active stop popup */}
        <AnimatePresence>
          {activeStop && (
            <TourStopPopup
              stop={activeStop}
              onClose={() => setActiveStop(null)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-6 text-xs text-content-secondary">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[var(--primary)]" />
          <span>Upcoming</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full border border-stroke bg-surface-secondary" />
          <span>Past</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500/50" />
          <span>Sold Out</span>
        </div>
      </div>
    </div>
  );
}

function TourStopMarker({
  stop,
  index,
  isActive,
  isHovered,
  onClick,
  onHover,
}: {
  stop: TourStop;
  index: number;
  isActive: boolean;
  isHovered: boolean;
  onClick: () => void;
  onHover: (isHovering: boolean) => void;
}) {
  const getMarkerColor = () => {
    if (stop.status === "sold-out") return "bg-red-500/50";
    if (stop.status === "cancelled") return "bg-zinc-600";
    if (stop.isPast) return "bg-surface-secondary border border-stroke";
    return "bg-[var(--primary)]";
  };

  return (
    <m.button
      className={`absolute z-10 flex items-center justify-center rounded-full transition-all ${getMarkerColor()}`}
      style={{
        left: `${stop.x}%`,
        top: `${stop.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: isActive || isHovered ? 1.5 : 1,
        opacity: 1,
        width: isActive || isHovered ? 16 : 12,
        height: isActive || isHovered ? 16 : 12,
      }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      aria-label={`${stop.city} - ${stop.venue}`}
    >
      {/* Pulse animation for upcoming shows */}
      {!stop.isPast && stop.status !== "sold-out" && (
        <span className="absolute h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-20" />
      )}
    </m.button>
  );
}

function TourStopPopup({
  stop,
  onClose,
}: {
  stop: TourStop;
  onClose: () => void;
}) {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      className="absolute left-1/2 top-4 z-20 w-64 -translate-x-1/2 rounded-xl border border-stroke-subtle bg-surface-secondary/95 p-4 shadow-xl backdrop-blur-sm"
    >
      <button
        onClick={onClose}
        className="absolute right-2 top-2 text-content-secondary transition-colors hover:text-content"
        aria-label="Close"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <div className="mb-1 text-xs font-medium text-[var(--primary)]">
        {stop.date}
      </div>
      <h4 className="mb-1 font-serif text-lg text-content">{stop.city}</h4>
      <p className="mb-3 text-sm text-content-secondary">{stop.venue}</p>

      {stop.status === "sold-out" ? (
        <span className="inline-flex items-center rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">
          Sold Out
        </span>
      ) : stop.href && !stop.isPast ? (
        <a
          href={stop.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--primary)] bg-transparent px-3 py-1.5 text-xs font-medium text-[var(--primary)] transition-all hover:bg-[var(--primary)] hover:text-black"
        >
          Get Tickets
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
            />
          </svg>
        </a>
      ) : null}
    </m.div>
  );
}

export default TourMap;
