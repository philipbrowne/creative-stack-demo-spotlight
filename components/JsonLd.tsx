import { siteConfig } from "@/config/site";

interface EventData {
  title: string;
  description?: string;
  date: string;
  endDate?: string;
  venue: string;
  venueAddress?: string;
  venueUrl?: string;
  link?: string;
  image?: string;
  category?: string;
  ticketPrice?: number;
  ticketCurrency?: string;
}

/**
 * Person/ProfilePage JSON-LD Schema
 * Includes sameAs for social profiles
 */
export function PersonJsonLd() {
  const sameAsLinks = [
    siteConfig.links.instagram,
    siteConfig.links.linkedin,
    siteConfig.links.youtube,
    siteConfig.links.twitter,
    siteConfig.links.github,
  ].filter(Boolean);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.bio,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
    },
    email: siteConfig.links.email,
    sameAs: sameAsLinks,
    ...(siteConfig.ogImage && {
      image: siteConfig.ogImage.startsWith("http")
        ? siteConfig.ogImage
        : `${siteConfig.url}${siteConfig.ogImage}`,
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

/**
 * ProfilePage JSON-LD Schema
 * For personal profile pages
 */
export function ProfilePageJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      description: siteConfig.bio,
      url: siteConfig.url,
      ...(siteConfig.ogImage && {
        image: siteConfig.ogImage.startsWith("http")
          ? siteConfig.ogImage
          : `${siteConfig.url}${siteConfig.ogImage}`,
      }),
    },
    dateCreated: new Date().toISOString(),
    dateModified: new Date().toISOString(),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

/**
 * WebSite JSON-LD Schema
 */
export function WebSiteJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.bio,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

/**
 * Event JSON-LD Schema with Offer markup
 * Use for individual event pages
 */
export function EventJsonLd({ event }: { event: EventData }) {
  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.date,
    ...(event.endDate && { endDate: event.endDate }),
    location: {
      "@type": "Place",
      name: event.venue,
      ...(event.venueAddress && {
        address: {
          "@type": "PostalAddress",
          streetAddress: event.venueAddress,
        },
      }),
      ...(event.venueUrl && { url: event.venueUrl }),
    },
    organizer: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    performer: {
      "@type": "Person",
      name: siteConfig.name,
    },
    ...(event.image && { image: event.image }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  };

  // Add Offer markup if there's a ticket link or price
  if (event.link || event.ticketPrice !== undefined) {
    const offer: Record<string, unknown> = {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      validFrom: new Date().toISOString(),
    };

    if (event.link) {
      offer.url = event.link;
    }

    if (event.ticketPrice !== undefined) {
      offer.price = event.ticketPrice;
      offer.priceCurrency = event.ticketCurrency || "USD";
    } else {
      // Free event
      offer.price = 0;
      offer.priceCurrency = "USD";
    }

    structuredData.offers = offer;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

/**
 * BreadcrumbList JSON-LD Schema
 */
export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

/**
 * Combined JSON-LD for layout (Person + WebSite + ProfilePage)
 */
export function LayoutJsonLd() {
  return (
    <>
      <PersonJsonLd />
      <WebSiteJsonLd />
      <ProfilePageJsonLd />
    </>
  );
}
