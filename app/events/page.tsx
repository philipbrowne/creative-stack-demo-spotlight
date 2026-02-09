import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import {
  upcomingEventsQuery,
  pastEventsQuery,
  type SanityEvent,
} from "@/sanity/lib/queries";
import { EventList } from "./EventList";

async function getEventsData(): Promise<{
  upcoming: SanityEvent[];
  past: SanityEvent[];
}> {
  if (!isSanityConfigured()) {
    return { upcoming: [], past: [] };
  }

  try {
    const [upcoming, past] = await Promise.all([
      client.fetch<SanityEvent[]>(upcomingEventsQuery),
      client.fetch<SanityEvent[]>(pastEventsQuery),
    ]);
    return { upcoming: upcoming || [], past: past || [] };
  } catch (error) {
    console.error("Error fetching events:", error);
    return { upcoming: [], past: [] };
  }
}

export const metadata: Metadata = {
  title: "Events",
  description: `Upcoming performances and events featuring ${siteConfig.name}`,
  alternates: {
    canonical: `${siteConfig.url}/events`,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

function generateEventJsonLd(events: SanityEvent[]) {
  return events.map((event) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    endDate: event.endDate || event.date,
    location: {
      "@type": "Place",
      name: event.venue,
      address: event.venueAddress || event.venue,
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
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(event.image && {
      image: urlFor(event.image).width(1200).height(630).url(),
    }),
    ...(event.link && {
      offers: {
        "@type": "Offer",
        url: event.link,
        availability: "https://schema.org/InStock",
      },
    }),
  }));
}

export default async function EventsPage() {
  const { upcoming, past } = await getEventsData();

  // Generate JSON-LD for upcoming events
  const eventJsonLd = generateEventJsonLd(upcoming);

  return (
    <>
      {/* JSON-LD Structured Data */}
      {eventJsonLd.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(eventJsonLd),
          }}
        />
      )}

      <div className="min-h-dvh">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-40">
          {/* Decorative background elements */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-64 -top-64 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[var(--primary)]/5 to-transparent blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-[var(--primary)]/3 to-transparent blur-3xl" />
          </div>

          <div className="container-content relative">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-[var(--primary)]">
                Live Performances
              </p>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-content md:text-5xl lg:text-6xl">
                Events
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-content-secondary md:text-lg">
                Experience the magic of live performance. Browse upcoming
                concerts, recitals, and opera productions.
              </p>
            </div>
          </div>
        </section>

        {/* Events List with Archive Toggle */}
        <section className="section-spacing">
          <div className="container-content">
            <EventList upcomingEvents={upcoming} pastEvents={past} />
          </div>
        </section>
      </div>
    </>
  );
}
