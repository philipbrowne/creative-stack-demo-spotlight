import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import { eventBySlugQuery, type SanityEvent } from "@/sanity/lib/queries";
import { formatDateRange } from "@/lib/utils";
import Section from "@/components/Section";
import { AddToCalendar } from "@/components/AddToCalendar";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static params for all events at build time
 * This enables Static Site Generation (SSG) for event pages
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured()) {
    return [];
  }

  try {
    const events = await client.fetch<{ slug: string }[]>(
      `*[_type == "event" && defined(slug.current)]{ "slug": slug.current }`,
    );
    return events;
  } catch (error) {
    console.error("Error generating static params for events:", error);
    return [];
  }
}

async function getEvent(slug: string): Promise<SanityEvent | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  try {
    return await client.fetch<SanityEvent>(eventBySlugQuery, { slug });
  } catch (error) {
    console.error("Error fetching event:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  const imageUrl = event.image
    ? urlFor(event.image).width(1200).height(630).url()
    : undefined;

  return {
    title: event.title,
    description: event.description || `${event.title} at ${event.venue}`,
    alternates: {
      canonical: `${siteConfig.url}/events/${slug}`,
    },
    openGraph: {
      title: event.title,
      description: event.description || `${event.title} at ${event.venue}`,
      type: "article",
      url: `${siteConfig.url}/events/${slug}`,
      images: imageUrl
        ? [{ url: imageUrl, width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: event.description || `${event.title} at ${event.venue}`,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    notFound();
  }

  const eventDate = new Date(event.date);
  const isPast = eventDate < new Date();

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    endDate: event.endDate || event.date,
    location: {
      "@type": "Place",
      name: event.venue,
      address: event.venueAddress || event.venue,
      ...(event.venueUrl && { url: event.venueUrl }),
    },
    description: event.description || `${event.title} at ${event.venue}`,
    performer: {
      "@type": "Person",
      name: siteConfig.name,
    },
    organizer: {
      "@type": "Person",
      name: siteConfig.name,
    },
    eventStatus: isPast
      ? "https://schema.org/EventCancelled"
      : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(event.image && {
      image: urlFor(event.image).width(1200).height(630).url(),
    }),
    ...(event.link &&
      !isPast && {
        offers: {
          "@type": "Offer",
          url: event.link,
          availability: "https://schema.org/InStock",
          ...(event.ticketPrice && {
            price: event.ticketPrice,
            priceCurrency: event.ticketCurrency || "USD",
          }),
        },
      }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-dvh">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
          {/* Background decorations */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-64 -top-64 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[var(--primary)]/5 to-transparent blur-3xl" />
          </div>

          <div className="container-content relative">
            {/* Back link */}
            <Link
              href="/events"
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-stroke px-4 py-2 text-sm text-content-secondary transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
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
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Back to Events
            </Link>

            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Event Image */}
              {event.image && (
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-stroke">
                  <Image
                    src={urlFor(event.image).width(800).height(600).url()}
                    alt={event.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {isPast && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                      <span className="rounded-full bg-surface-tertiary px-4 py-2 text-sm font-medium text-content-secondary">
                        Past Event
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Event Details */}
              <div className="flex flex-col justify-center">
                {event.category && (
                  <p className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--primary)]">
                    {event.category}
                  </p>
                )}

                <h1 className="font-serif text-4xl font-bold text-content md:text-5xl">
                  {event.title}
                </h1>

                <div className="mt-6 rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-4 space-y-3 text-content-secondary">
                  <div className="flex items-center gap-3">
                    <svg
                      className="h-5 w-5 text-content-muted"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                      />
                    </svg>
                    <span>{formatDateRange(event.date, event.endDate)}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      className="h-5 w-5 text-content-muted"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                    {event.venueUrl ? (
                      <a
                        href={event.venueUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--primary)] hover:underline"
                      >
                        {event.venue}
                      </a>
                    ) : (
                      <span>{event.venue}</span>
                    )}
                  </div>

                  {event.venueAddress && (
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-5 w-5 text-content-muted"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                        />
                      </svg>
                      <span>{event.venueAddress}</span>
                    </div>
                  )}

                  {event.ticketPrice && !isPast && (
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-5 w-5 text-content-muted"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z"
                        />
                      </svg>
                      <span>
                        {event.ticketCurrency || "$"}
                        {event.ticketPrice}
                      </span>
                    </div>
                  )}
                </div>

                {/* CTA Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {event.link && !isPast && (
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-black transition-all hover:bg-[var(--primary-dark)] hover:shadow-lg"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z"
                        />
                      </svg>
                      {event.linkText || "Get Tickets"}
                    </a>
                  )}

                  {/* Add to Calendar - only for upcoming events */}
                  {!isPast && (
                    <AddToCalendar
                      title={event.title}
                      description={event.description}
                      startDate={event.date}
                      endDate={event.endDate}
                      venue={event.venue}
                      venueAddress={event.venueAddress}
                      variant="button"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Description Section */}
        {event.description && (
          <Section>
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-serif text-2xl font-bold text-content">
                About This Event
              </h2>
              <p className="text-lg leading-relaxed text-content-secondary">
                {event.description}
              </p>
            </div>
          </Section>
        )}
      </div>
    </>
  );
}
