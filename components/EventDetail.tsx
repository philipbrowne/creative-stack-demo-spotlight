"use client";

import Image from "next/image";
import Share from "@/components/Share";

interface EventDetailProps {
  /** Event title */
  title: string;
  /** Event description */
  description?: string;
  /** Event date/time */
  date: string;
  /** End date/time (for multi-day events) */
  endDate?: string;
  /** Venue name */
  venue?: string;
  /** Full address */
  address?: string;
  /** Ticket/registration URL */
  ticketUrl?: string;
  /** Event image */
  image?: string;
  /** Additional details */
  details?: string[];
}

/**
 * EventDetail Component
 * Full event detail view with map directions and calendar integration
 */
export default function EventDetail({
  title,
  description,
  date,
  endDate,
  venue,
  address,
  ticketUrl,
  image,
  details,
}: EventDetailProps) {
  // Format date for display
  const formatDisplayDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatDisplayTime = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  // Generate Google Calendar link
  const generateGCalLink = () => {
    const startDate = new Date(date);
    const end = endDate
      ? new Date(endDate)
      : new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Default 2 hours

    // Format: YYYYMMDDTHHmmssZ
    const formatGCalDate = (d: Date) => {
      return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    };

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: `${formatGCalDate(startDate)}/${formatGCalDate(end)}`,
      details: description || "",
      location: address || venue || "",
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  // Generate Google Maps directions link
  const generateMapsLink = () => {
    const query = encodeURIComponent(address || venue || "");
    return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  };

  // Generate Apple Maps directions link
  const generateAppleMapsLink = () => {
    const query = encodeURIComponent(address || venue || "");
    return `https://maps.apple.com/?daddr=${query}`;
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-stroke bg-surface-secondary">
      {/* Event Image */}
      {image && (
        <div className="relative aspect-video">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>
      )}

      <div className="p-6 sm:p-8">
        {/* Title */}
        <h1 className="mb-4 font-serif text-3xl text-content sm:text-4xl">
          {title}
        </h1>

        {/* Date & Time */}
        <div className="mb-6 flex flex-wrap items-center gap-4 text-content-secondary">
          <div className="flex items-center gap-2">
            <svg
              className="h-5 w-5 text-[var(--primary)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            <span>{formatDisplayDate(date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              className="h-5 w-5 text-[var(--primary)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <span>{formatDisplayTime(date)}</span>
          </div>
        </div>

        {/* Venue & Address */}
        {(venue || address) && (
          <div className="mb-6 rounded-xl border border-stroke-subtle bg-surface-secondary p-4">
            <div className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--primary)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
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
              <div>
                {venue && <p className="font-medium text-content">{venue}</p>}
                {address && (
                  <p className="text-sm text-content-secondary">{address}</p>
                )}

                {/* Direction Links */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={generateMapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stroke bg-surface-secondary px-3 py-1.5 text-xs font-medium text-content-secondary transition-colors hover:border-[var(--primary)]/50 hover:text-content"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    Google Maps
                  </a>
                  <a
                    href={generateAppleMapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stroke bg-surface-secondary px-3 py-1.5 text-xs font-medium text-content-secondary transition-colors hover:border-[var(--primary)]/50 hover:text-content"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    Apple Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Description */}
        {description && (
          <div className="mb-6">
            <p className="leading-relaxed text-content-secondary">
              {description}
            </p>
          </div>
        )}

        {/* Details List */}
        {details && details.length > 0 && (
          <div className="mb-6">
            <h3 className="mb-3 font-semibold text-content">Event Details</h3>
            <ul className="space-y-2">
              {details.map((detail, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-content-secondary"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--primary)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 border-t border-stroke-subtle pt-6">
          {/* Add to Calendar */}
          <a
            href={generateGCalLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface-secondary px-5 py-2.5 text-sm font-medium text-content transition-all hover:border-[var(--primary)]/50 hover:bg-surface-tertiary"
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
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
              />
            </svg>
            Add to Google Calendar
          </a>

          {/* Get Tickets */}
          {ticketUrl && (
            <a
              href={ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-black transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--primary)" }}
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
                  d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 0 1 0 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 0 1 0-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375Z"
                />
              </svg>
              Get Tickets
            </a>
          )}
        </div>

        {/* Share */}
        <div className="mt-6 border-t border-stroke-subtle pt-6">
          <p className="mb-3 text-sm text-content-muted">Share this event</p>
          <Share title={title} />
        </div>
      </div>
    </article>
  );
}
