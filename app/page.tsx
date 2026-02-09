import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { client, isSanityConfigured } from "@/sanity/client";
import SplitScreenHero from "@/components/SplitScreenHero";
import Section from "@/components/Section";
import { uiIcons } from "@/lib/icons";

// Lazy-load below-fold components to reduce initial JS bundle and improve LCP
const BigContact = dynamic(() => import("@/components/BigContact"), {
  ssr: true,
  loading: () => (
    <div className="py-section-lg">
      <div className="mx-auto h-96 max-w-2xl animate-pulse rounded-2xl bg-surface-secondary" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.bio,
  alternates: {
    canonical: siteConfig.url,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

// GROQ Queries
const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  tagline,
  bio,
  location,
  contactEmail,
  socialLinks,
  defaultTheme,
  "ogImage": ogImage.asset->url,
  heroImage {
    asset->{
      _id,
      url,
      metadata {
        lqip
      }
    },
    alt
  },
  heroVideo,
  footerText,
  imdbUrl
}`;

const featuredCreditsQuery = `*[_type == "credit" && isFeatured == true && isArchived != true] | order(year desc)[0...4]{
  _id,
  title,
  role,
  category,
  year,
  organization
}`;

// Types for Sanity data
interface SanitySiteSettings {
  siteName?: string;
  tagline?: string;
  bio?: string;
  location?: string;
  contactEmail?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
    imdb?: string;
  };
  defaultTheme?: string;
  ogImage?: string;
  heroImage?: {
    asset?: {
      _id: string;
      url: string;
      metadata?: {
        lqip?: string;
      };
    };
    alt?: string;
  };
  heroVideo?: string;
  footerText?: string;
  imdbUrl?: string;
}

interface SanityCredit {
  _id: string;
  title: string;
  role: string;
  category: string;
  year: number;
  organization?: string;
}

async function getHomePageData() {
  if (!isSanityConfigured()) {
    return { settings: null, credits: [] };
  }

  const [settings, credits] = await Promise.all([
    client.fetch<SanitySiteSettings>(siteSettingsQuery),
    client.fetch<SanityCredit[]>(featuredCreditsQuery),
  ]);

  return { settings, credits };
}

export default async function HomePage() {
  const { settings, credits } = await getHomePageData();

  // Use Sanity data if available, otherwise fall back to siteConfig
  const heroName = settings?.siteName || siteConfig.name;
  const heroBio = settings?.bio || siteConfig.bio;
  const heroLocation = settings?.location || siteConfig.location;
  const headshotUrl = settings?.heroImage?.asset?.url || siteConfig.headshotUrl;
  const imdbUrl = settings?.imdbUrl || siteConfig.imdbUrl;

  // Default featured credits for demo
  const defaultCredits = [
    {
      _id: "1",
      title: "The Last Light",
      role: "Lead",
      category: "Film",
      year: 2024,
      organization: "A24",
    },
    {
      _id: "2",
      title: "Chicago Fire",
      role: "Guest Star",
      category: "Television",
      year: 2023,
      organization: "NBC",
    },
    {
      _id: "3",
      title: "Hadestown",
      role: "Eurydice",
      category: "Broadway",
      year: 2022,
      organization: "Walter Kerr Theatre",
    },
    {
      _id: "4",
      title: "Mare of Easttown",
      role: "Recurring",
      category: "Television",
      year: 2021,
      organization: "HBO",
    },
  ];

  const displayCredits = credits.length > 0 ? credits : defaultCredits;

  return (
    <>
      {/* Split-Screen Hero - Actor-focused layout */}
      <SplitScreenHero
        name={heroName}
        role={siteConfig.role}
        location={heroLocation}
        bio={heroBio}
        headshotUrl={headshotUrl}
        primaryCta="Watch Reel"
        primaryHref="/reel"
        secondaryCta="View Resume"
        secondaryHref="/resume"
        imdbUrl={imdbUrl}
        showAvailability={true}
        availabilityText="Booking 2025"
      />

      {/* Featured Credits Section */}
      <Section
        id="credits"
        className="border-t border-stroke-subtle py-section-md"
      >
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
              Recent Work
            </h2>
            <p className="mt-2 text-2xl font-bold text-content sm:text-3xl">
              Selected Credits
            </p>
          </div>
          <Link
            href="/resume"
            className="hidden items-center gap-2 text-sm font-medium uppercase tracking-wider text-content-secondary transition-colors hover:text-[var(--primary)] sm:inline-flex"
          >
            Full Resume
            <uiIcons.arrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Credits Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayCredits.map((credit) => (
            <div
              key={credit._id}
              className="group border-l-2 border-stroke-subtle pl-4 transition-colors hover:border-[var(--primary)]"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                {credit.category}
              </p>
              <h3 className="mt-1 font-semibold text-content">
                {credit.title}
              </h3>
              <p className="mt-1 text-sm text-content-secondary">
                {credit.role}
              </p>
              <p className="mt-2 text-xs text-content-muted">
                {credit.organization} • {credit.year}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile link */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-content-secondary transition-colors hover:text-[var(--primary)]"
          >
            View Full Resume
            <uiIcons.arrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="py-section-lg">
        <BigContact
          id="contact"
          title="Let's Create Together"
          subtitle="Seeking representation or interested in working together? I'd love to hear from you."
          showAvailability={true}
          availabilityText="Booking 2025"
          showLocation={true}
          enableParallax={true}
        />
      </Section>
    </>
  );
}
