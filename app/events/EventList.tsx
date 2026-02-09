"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Archive, ChevronDown, History } from "lucide-react";
import type { SanityEvent } from "@/sanity/lib/queries";
import { getYear } from "@/lib/utils";
import { EmptyEvents } from "@/components/EmptyEvents";
import { EventCard, GroupedEventCard } from "@/components/EventCard";
import { GoldSeparator } from "@/components/Separator";

interface EventListProps {
  upcomingEvents: SanityEvent[];
  pastEvents: SanityEvent[];
}

/**
 * Group events by their title (for multiple performances of same program)
 */
function groupEventsByTitle(events: SanityEvent[]): Map<string, SanityEvent[]> {
  const groups = new Map<string, SanityEvent[]>();

  events.forEach((event) => {
    const key = event.title.toLowerCase().trim();
    const existing = groups.get(key) || [];
    groups.set(key, [...existing, event]);
  });

  return groups;
}

export function EventList({ upcomingEvents, pastEvents }: EventListProps) {
  const [showPastPerformances, setShowPastPerformances] = useState(false);

  // Group upcoming events by title
  const groupedUpcoming = useMemo(() => {
    return groupEventsByTitle(upcomingEvents);
  }, [upcomingEvents]);

  // Group past events by year, then by title within each year
  const pastEventsByYear = useMemo(() => {
    const byYear: Record<number, SanityEvent[]> = {};

    pastEvents.forEach((event) => {
      const year = getYear(event.date);
      if (!byYear[year]) {
        byYear[year] = [];
      }
      byYear[year].push(event);
    });

    return byYear;
  }, [pastEvents]);

  const sortedYears = Object.keys(pastEventsByYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="text-center">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-content md:text-4xl">
          Upcoming Performances
        </h2>
        <GoldSeparator className="mt-4" />
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 ? (
        <div className="space-y-4">
          {Array.from(groupedUpcoming.entries()).map(([key, events]) => (
            <GroupedEventCard
              key={key}
              title={events[0].title}
              events={events}
              showCalendar={true}
            />
          ))}
        </div>
      ) : (
        <EmptyEvents showCTA={true} />
      )}

      {/* Past Performances Toggle */}
      {pastEvents.length > 0 && (
        <div className="pt-8">
          {/* Toggle Button */}
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex items-center gap-4">
              <div className="hidden h-px w-16 bg-gradient-to-r from-transparent to-stroke sm:block" />
              <button
                onClick={() => setShowPastPerformances(!showPastPerformances)}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-stroke bg-surface-secondary/70 px-5 py-2.5 text-sm font-medium text-content-secondary transition-all hover:border-[var(--primary)]/30 hover:text-[var(--primary)]"
                aria-expanded={showPastPerformances}
              >
                <History className="h-4 w-4 transition-colors group-hover:text-[var(--primary)]" />
                <span>View Past Performances</span>
                <span className="rounded-full bg-surface-tertiary px-2.5 py-0.5 text-xs tabular-nums text-content-secondary transition-colors group-hover:bg-[var(--primary)]/10 group-hover:text-[var(--primary)]">
                  {pastEvents.length}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${showPastPerformances ? "rotate-180" : ""}`}
                />
              </button>
              <div className="hidden h-px w-16 bg-gradient-to-l from-transparent to-stroke sm:block" />
            </div>
            <p className="max-w-md text-sm text-content-muted">
              Browse the complete performance history to see past engagements
              and venues.
            </p>
          </div>

          {/* Past Events Content */}
          {showPastPerformances && (
            <div className="mt-12 space-y-12 border-t border-stroke-subtle pt-12">
              {/* Archive Section Header */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-surface-tertiary px-4 py-1.5 text-sm text-content-secondary">
                  <Archive className="h-4 w-4" />
                  <span>Performance Archive</span>
                </div>
              </div>

              {/* Events by Year */}
              {sortedYears.map((year) => {
                const yearEvents = pastEventsByYear[year];
                const groupedYear = groupEventsByTitle(yearEvents);

                return (
                  <div key={year} className="relative">
                    {/* Sticky Year Header */}
                    <div className="sticky top-20 z-10 mb-6">
                      <div className="inline-flex items-center gap-3">
                        <h3 className="rounded-full bg-surface-secondary px-5 py-2 font-mono text-xl font-bold text-[var(--primary)] shadow-lg ring-1 ring-stroke backdrop-blur-md">
                          {year}
                        </h3>
                        <span className="text-sm text-content-muted">
                          {yearEvents.length} event
                          {yearEvents.length !== 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>

                    {/* Events for this year */}
                    <div className="space-y-3">
                      {Array.from(groupedYear.entries()).map(([key, events]) =>
                        events.length > 1 ? (
                          <GroupedEventCard
                            key={key}
                            title={events[0].title}
                            events={events}
                            showCalendar={false}
                          />
                        ) : (
                          <EventCard
                            key={events[0]._id}
                            event={events[0]}
                            isArchived={true}
                            showCalendar={false}
                          />
                        ),
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Credits Link */}
      <div className="pt-8 text-center">
        <div className="flex flex-col items-center gap-3 text-content-muted sm:flex-row sm:justify-center">
          <div className="hidden h-px w-12 bg-gradient-to-r from-transparent to-stroke sm:block" />
          <span className="text-sm">See full performance history</span>
          <Link
            href="/credits"
            className="inline-flex min-h-[44px] items-center justify-center text-sm font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-light)]"
          >
            View Credits & Repertoire
          </Link>
          <div className="hidden h-px w-12 bg-gradient-to-l from-transparent to-stroke sm:block" />
        </div>
      </div>
    </div>
  );
}
