"use client";

import { memo } from "react";
import Link from "next/link";
import { ExternalLink, Ticket, MapPin } from "lucide-react";
import type { SanityEvent } from "@/sanity/lib/queries";
import { getMonthAbbr, getDayPadded, isPastDate } from "@/lib/utils";
import { AddToCalendar } from "./AddToCalendar";

interface EventCardProps {
  event: SanityEvent;
  isArchived?: boolean;
  showCalendar?: boolean;
}

export const EventCard = memo(function EventCard({
  event,
  isArchived = false,
  showCalendar = false,
}: EventCardProps) {
  const eventIsPast = isPastDate(event.date);
  const hasTickets = event.link && !eventIsPast;
  const isFreeEvent = !event.ticketPrice && !event.link;

  return (
    <article className="group relative overflow-hidden rounded-xl border border-stroke-subtle bg-gradient-to-r from-surface-secondary/80 via-surface-secondary/60 to-surface-secondary/40 transition-all duration-300 hover:border-[var(--primary)]/20 hover:shadow-[0_0_40px_-15px_rgba(var(--primary-rgb),0.1)]">
      {/* Subtle hover glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[var(--primary)]/5 blur-2xl" />
      </div>

      <div className="relative flex items-center gap-4 p-4 md:gap-6 md:p-5">
        {/* Date Block - Left */}
        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg border border-stroke-subtle bg-surface/40 md:h-20 md:w-20">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--primary)]">
            {getMonthAbbr(event.date)}
          </span>
          <span className="font-serif text-2xl font-bold leading-none text-content md:text-3xl">
            {getDayPadded(event.date)}
          </span>
        </div>

        {/* Title & Venue - Middle */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/events/${event.slug.current}`}
              className="truncate font-serif text-lg font-bold text-content transition-colors duration-200 hover:text-[var(--primary)] md:text-xl"
            >
              {event.title}
            </Link>
            {isArchived && (
              <span className="inline-flex shrink-0 items-center rounded-full bg-surface-secondary/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-content-muted">
                Past
              </span>
            )}
          </div>

          {event.category && (
            <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-[var(--primary)]/70">
              {event.category}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-content-secondary">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-content-muted" />
              {event.venueUrl ? (
                <a
                  href={event.venueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-content-secondary transition-colors hover:text-[var(--primary)]"
                >
                  {event.venue}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span>{event.venue}</span>
              )}
            </span>
            {event.venueAddress && (
              <>
                <span className="hidden text-content-muted sm:inline">|</span>
                <span className="hidden text-content-muted sm:inline">
                  {event.venueAddress}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Ticket Button / Badge - Right */}
        <div className="flex shrink-0 flex-col items-end gap-2">
          {hasTickets ? (
            <a
              href={event.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-black transition-all duration-200 hover:shadow-lg hover:shadow-[var(--primary)]/20"
            >
              <Ticket className="h-4 w-4" />
              <span className="hidden sm:inline">
                {event.linkText || "Get Tickets"}
              </span>
            </a>
          ) : isFreeEvent && !eventIsPast ? (
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Free
            </span>
          ) : eventIsPast ? (
            <span className="inline-flex items-center rounded-full border border-stroke bg-surface-secondary/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-content-muted">
              Ended
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-stroke bg-surface-secondary/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-content-secondary">
              Private
            </span>
          )}

          {/* Add to Calendar - only for upcoming events */}
          {showCalendar && !eventIsPast && (
            <AddToCalendar
              title={event.title}
              description={event.description}
              startDate={event.date}
              endDate={event.endDate}
              venue={event.venue}
              venueAddress={event.venueAddress}
              variant="icon"
            />
          )}
        </div>
      </div>
    </article>
  );
});

EventCard.displayName = "EventCard";

/**
 * Grouped Event Card for multiple performances of the same program
 */
interface GroupedEventCardProps {
  title: string;
  events: SanityEvent[];
  showCalendar?: boolean;
}

export const GroupedEventCard = memo(function GroupedEventCard({
  title,
  events,
  showCalendar = false,
}: GroupedEventCardProps) {
  const [firstEvent] = events;
  const hasMultiple = events.length > 1;

  if (!hasMultiple) {
    return <EventCard event={firstEvent} showCalendar={showCalendar} />;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-stroke-subtle bg-gradient-to-br from-surface-secondary/80 to-surface-secondary/40">
      {/* Header */}
      <div className="border-b border-stroke-subtle bg-surface/20 px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <Link
              href={`/events/${firstEvent.slug.current}`}
              className="font-serif text-xl font-bold text-content transition-colors hover:text-[var(--primary)] md:text-2xl"
            >
              {title}
            </Link>
            {firstEvent.category && (
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[var(--primary)]/70">
                {firstEvent.category}
              </p>
            )}
          </div>
          <span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--primary)]">
            {events.length} Performances
          </span>
        </div>
        {firstEvent.description && (
          <p className="mt-3 line-clamp-2 text-sm text-content-secondary">
            {firstEvent.description}
          </p>
        )}
      </div>

      {/* Individual Dates */}
      <div className="divide-y divide-stroke-subtle/50">
        {events.map((event) => {
          const eventIsPast = isPastDate(event.date);
          const hasTickets = event.link && !eventIsPast;

          return (
            <div
              key={event._id}
              className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-surface-secondary/30"
            >
              {/* Date */}
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-stroke-subtle bg-surface/30">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--primary)]">
                  {getMonthAbbr(event.date)}
                </span>
                <span className="font-serif text-lg font-bold leading-none text-content">
                  {getDayPadded(event.date)}
                </span>
              </div>

              {/* Venue */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-sm">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-content-muted" />
                  {event.venueUrl ? (
                    <a
                      href={event.venueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-content-secondary transition-colors hover:text-[var(--primary)]"
                    >
                      {event.venue}
                      <ExternalLink className="ml-1 inline h-3 w-3" />
                    </a>
                  ) : (
                    <span className="truncate text-content-secondary">
                      {event.venue}
                    </span>
                  )}
                </div>
                {event.venueAddress && (
                  <p className="mt-0.5 truncate text-xs text-content-muted">
                    {event.venueAddress}
                  </p>
                )}
              </div>

              {/* Action */}
              <div className="flex shrink-0 items-center gap-2">
                {hasTickets ? (
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--primary)] px-3 text-xs font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    <Ticket className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Tickets</span>
                  </a>
                ) : eventIsPast ? (
                  <span className="text-xs text-content-muted">Ended</span>
                ) : (
                  <span className="text-xs text-content-muted">Free</span>
                )}

                {showCalendar && !eventIsPast && (
                  <AddToCalendar
                    title={event.title}
                    description={event.description}
                    startDate={event.date}
                    endDate={event.endDate}
                    venue={event.venue}
                    venueAddress={event.venueAddress}
                    variant="icon"
                    className="scale-90"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

GroupedEventCard.displayName = "GroupedEventCard";
