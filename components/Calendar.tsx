"use client";

import { useState } from "react";

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: string; // ISO 8601 format
  endDate?: string;
  location?: string;
  url?: string;
  allDay?: boolean;
}

interface CalendarProps {
  events: CalendarEvent[];
  showAddToCalendar?: boolean;
  showICalLink?: boolean;
  iCalFeedUrl?: string;
  className?: string;
}

/**
 * Generate iCal format string for a single event
 */
function generateICalEvent(event: CalendarEvent): string {
  const formatDate = (date: string, allDay?: boolean) => {
    const d = new Date(date);
    if (allDay) {
      return d.toISOString().split("T")[0].replace(/-/g, "");
    }
    return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const startDate = formatDate(event.startDate, event.allDay);
  const endDate = event.endDate
    ? formatDate(event.endDate, event.allDay)
    : formatDate(event.startDate, event.allDay);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Creative Stack//Event Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@creativestack`,
    `DTSTAMP:${formatDate(new Date().toISOString())}`,
    event.allDay ? `DTSTART;VALUE=DATE:${startDate}` : `DTSTART:${startDate}`,
    event.allDay ? `DTEND;VALUE=DATE:${endDate}` : `DTEND:${endDate}`,
    `SUMMARY:${escapeICalText(event.title)}`,
  ];

  if (event.description) {
    lines.push(`DESCRIPTION:${escapeICalText(event.description)}`);
  }
  if (event.location) {
    lines.push(`LOCATION:${escapeICalText(event.location)}`);
  }
  if (event.url) {
    lines.push(`URL:${event.url}`);
  }

  lines.push("END:VEVENT", "END:VCALENDAR");

  return lines.join("\r\n");
}

/**
 * Escape special characters for iCal format
 */
function escapeICalText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

/**
 * Download iCal file for a single event
 */
function downloadICalEvent(event: CalendarEvent) {
  const icalContent = generateICalEvent(event);
  const blob = new Blob([icalContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.title.replace(/[^a-z0-9]/gi, "_")}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generate Google Calendar URL
 */
function getGoogleCalendarUrl(event: CalendarEvent): string {
  const formatDate = (date: string) => {
    return (
      new Date(date).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
    );
  };

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${formatDate(event.startDate)}/${formatDate(event.endDate || event.startDate)}`,
  });

  if (event.description) params.set("details", event.description);
  if (event.location) params.set("location", event.location);

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Calendar Component with iCal Export
 */
export function Calendar({
  events,
  showAddToCalendar = true,
  showICalLink = true,
  iCalFeedUrl,
  className = "",
}: CalendarProps) {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const formatEventDate = (
    startDate: string,
    endDate?: string,
    allDay?: boolean,
  ) => {
    const start = new Date(startDate);
    const options: Intl.DateTimeFormatOptions = allDay
      ? { weekday: "short", month: "short", day: "numeric" }
      : {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        };

    if (endDate && new Date(endDate).toDateString() !== start.toDateString()) {
      const end = new Date(endDate);
      return `${start.toLocaleDateString("en-US", options)} – ${end.toLocaleDateString("en-US", options)}`;
    }

    return start.toLocaleDateString("en-US", options);
  };

  const isUpcoming = (date: string) => new Date(date) >= new Date();

  const upcomingEvents = events.filter((e) => isUpcoming(e.startDate));
  const pastEvents = events.filter((e) => !isUpcoming(e.startDate));

  return (
    <div className={className}>
      {/* iCal Feed Link */}
      {showICalLink && iCalFeedUrl && (
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <a
            href={iCalFeedUrl}
            className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-surface-secondary px-4 py-2 text-sm font-medium text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-content"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            Subscribe to Calendar (iCal)
          </a>
          <p className="text-xs text-content-muted">
            Add this feed to your calendar app for automatic updates
          </p>
        </div>
      )}

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="mb-8">
          <h3 className="mb-4 text-lg font-semibold text-content">
            Upcoming Events
          </h3>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="group overflow-hidden rounded-xl border border-stroke-subtle bg-gradient-to-br from-surface-secondary/90 to-surface-secondary/50 transition-all hover:border-stroke"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-content">
                        {event.title}
                      </h4>
                      <p className="mt-1 text-sm text-[var(--primary)]">
                        {formatEventDate(
                          event.startDate,
                          event.endDate,
                          event.allDay,
                        )}
                      </p>
                      {event.location && (
                        <p className="mt-1 flex items-center gap-1 text-sm text-content-secondary">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                            />
                          </svg>
                          {event.location}
                        </p>
                      )}
                    </div>

                    {/* Add to Calendar Button */}
                    {showAddToCalendar && (
                      <button
                        onClick={() =>
                          setExpandedEvent(
                            expandedEvent === event.id ? null : event.id,
                          )
                        }
                        className="flex-shrink-0 rounded-lg border border-stroke p-2 text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
                        aria-label="Add to calendar"
                        aria-expanded={expandedEvent === event.id}
                      >
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4.5v15m7.5-7.5h-15"
                          />
                        </svg>
                      </button>
                    )}
                  </div>

                  {/* Expanded Calendar Options */}
                  {expandedEvent === event.id && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-stroke-subtle pt-4">
                      <button
                        onClick={() => downloadICalEvent(event)}
                        className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-surface-secondary px-3 py-2 text-xs font-medium text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-content"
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
                            d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                          />
                        </svg>
                        Download .ics
                      </button>
                      <a
                        href={getGoogleCalendarUrl(event)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-surface-secondary px-3 py-2 text-xs font-medium text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-content"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path
                            d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M8 12h8M12 8v8"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        Google Calendar
                      </a>
                      {event.url && (
                        <a
                          href={event.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-surface-secondary px-3 py-2 text-xs font-medium text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-content"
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
                              d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                            />
                          </svg>
                          Event Details
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section>
          <h3 className="mb-4 text-lg font-semibold text-content-secondary">
            Past Events
          </h3>
          <div className="space-y-2">
            {pastEvents.slice(0, 5).map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between gap-4 rounded-lg border border-stroke-subtle bg-surface-secondary p-3 opacity-60"
              >
                <div>
                  <p className="text-sm font-medium text-content-secondary">
                    {event.title}
                  </p>
                  <p className="text-xs text-content-muted">
                    {formatEventDate(
                      event.startDate,
                      event.endDate,
                      event.allDay,
                    )}
                  </p>
                </div>
                {event.url && (
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-content-muted hover:text-content-secondary"
                  >
                    View
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {events.length === 0 && (
        <div className="rounded-xl border border-stroke-subtle bg-surface-secondary p-8 text-center">
          <svg
            className="mx-auto h-12 w-12 text-content-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
            />
          </svg>
          <p className="mt-4 text-content-muted">No events scheduled.</p>
        </div>
      )}
    </div>
  );
}

export default Calendar;
