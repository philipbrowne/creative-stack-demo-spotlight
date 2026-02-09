"use client";

import { useRef, useMemo } from "react";
import { m, useInView, Variants } from "framer-motion";
import {
  fadeInLeft,
  fadeInRight,
  staggerItem,
  easings,
} from "@/lib/animations";

export interface TimelineEvent {
  /** Year or date string */
  date: string;
  /** Event title */
  title: string;
  /** Event description */
  description?: string;
  /** Optional icon */
  icon?: React.ReactNode;
  /** Optional image URL */
  image?: string;
  /** Optional link */
  href?: string;
  /** Highlight this event */
  featured?: boolean;
}

export interface TimelineProps {
  /** Array of timeline events */
  events: TimelineEvent[];
  /** Timeline orientation */
  orientation?: "vertical" | "horizontal";
  /** Alternate sides for vertical timeline */
  alternating?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Vertical Timeline Component
 * Displays events in chronological order with animated reveal
 */
export function Timeline({
  events,
  orientation = "vertical",
  alternating = true,
  className = "",
}: TimelineProps) {
  if (orientation === "horizontal") {
    return <HorizontalTimeline events={events} className={className} />;
  }

  return (
    <div className={`relative ${className}`}>
      {/* Center line - Gold gradient */}
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--primary)]/30 to-transparent md:block hidden" />
      <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-[var(--primary)]/30 to-transparent md:hidden" />

      <div className="space-y-12">
        {events.map((event, index) => (
          <TimelineItem
            key={index}
            event={event}
            index={index}
            isLeft={alternating && index % 2 === 0}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineItem({
  event,
  index,
  isLeft,
}: {
  event: TimelineEvent;
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Use library presets with custom delay based on index
  const baseVariant = isLeft ? fadeInLeft : fadeInRight;
  const variants: Variants = useMemo(
    () => ({
      hidden: baseVariant.hidden,
      visible: {
        ...baseVariant.visible,
        transition: {
          duration: 0.5,
          delay: index * 0.1,
          ease: easings.smoothOut,
        },
      },
    }),
    [index, baseVariant],
  );

  return (
    <m.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`relative flex items-center gap-8 ${
        isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Content */}
      <div
        className={`ml-12 flex-1 md:ml-0 ${
          isLeft ? "md:text-right md:pr-12" : "md:pl-12"
        }`}
      >
        <div
          className={`group rounded-2xl border bg-gradient-to-b from-surface-secondary/50 to-transparent p-6 transition-all duration-300 hover:-translate-y-1 ${
            event.featured
              ? "border-[var(--primary)]/40 hover:border-[var(--primary)]/60"
              : "border-stroke-subtle hover:border-stroke"
          }`}
        >
          {/* Date badge */}
          <div
            className={`mb-3 inline-flex items-center rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-3 py-1 text-xs font-medium text-[var(--primary)] ${
              isLeft ? "md:ml-auto" : ""
            }`}
          >
            {event.date}
          </div>

          {/* Title */}
          <h3 className="mb-2 font-serif text-xl text-content">
            {event.title}
          </h3>

          {/* Description */}
          {event.description && (
            <p className="text-sm leading-relaxed text-content-secondary">
              {event.description}
            </p>
          )}

          {/* Link */}
          {event.href && (
            <a
              href={event.href}
              className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--primary)] transition-colors hover:text-content"
            >
              Learn more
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
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Center dot - Desktop - Gold dot with outer ring */}
      <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-surface ${
            event.featured
              ? "bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/40"
              : "border-2 border-[var(--primary)]/50 bg-surface"
          }`}
        >
          {event.icon && <span className="text-xs">{event.icon}</span>}
        </div>
      </div>

      {/* Left dot - Mobile - Gold dot with outer ring */}
      <div className="absolute left-4 -translate-x-1/2 md:hidden">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-surface ${
            event.featured
              ? "bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/40"
              : "border-2 border-[var(--primary)]/50 bg-surface"
          }`}
        />
      </div>

      {/* Empty space for alignment */}
      <div className="hidden flex-1 md:block" />
    </m.div>
  );
}

function HorizontalTimeline({
  events,
  className,
}: {
  events: TimelineEvent[];
  className?: string;
}) {
  return (
    <div className={`relative overflow-x-auto pb-4 ${className}`}>
      {/* Horizontal line */}
      <div className="absolute left-0 right-0 top-6 h-px bg-gradient-to-r from-transparent via-stroke to-transparent" />

      <div className="flex gap-8 px-4">
        {events.map((event, index) => (
          <HorizontalTimelineItem key={index} event={event} index={index} />
        ))}
      </div>
    </div>
  );
}

function HorizontalTimelineItem({
  event,
  index,
}: {
  event: TimelineEvent;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  // Use staggerItem preset with custom delay
  const variants: Variants = useMemo(
    () => ({
      hidden: staggerItem.hidden,
      visible: {
        ...staggerItem.visible,
        transition: {
          duration: 0.5,
          delay: index * 0.1,
          ease: easings.smoothOut,
        },
      },
    }),
    [index],
  );

  return (
    <m.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative flex min-w-[200px] flex-col items-center pt-12"
    >
      {/* Dot */}
      <div
        className={`absolute top-4 flex h-4 w-4 items-center justify-center rounded-full ${
          event.featured
            ? "bg-[var(--primary)] shadow-lg shadow-[var(--primary)]/30"
            : "border-2 border-stroke bg-surface"
        }`}
      />

      {/* Content */}
      <div className="text-center">
        <div className="mb-2 text-xs font-medium text-[var(--primary)]">
          {event.date}
        </div>
        <h4 className="mb-1 font-serif text-lg text-content">{event.title}</h4>
        {event.description && (
          <p className="text-xs text-content-secondary">{event.description}</p>
        )}
      </div>
    </m.div>
  );
}

export default Timeline;
