import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { client, isSanityConfigured } from "@/sanity/client";
import {
  allServicesQuery,
  getSiteSettingsQuery,
  type SanityService,
  type SanitySiteSettings,
} from "@/sanity/lib/queries";
import PricingTable from "@/components/PricingTable";
import TestimonialCarousel, {
  type Testimonial,
} from "@/components/TestimonialCarousel";
import BigContact from "@/components/BigContact";
import ServiceCard from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Services",
  description: `Professional services offered by ${siteConfig.name} - Teaching, Coaching, and Consulting.`,
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

async function getServicesPageData(): Promise<{
  services: SanityService[];
  settings: SanitySiteSettings | null;
}> {
  if (!isSanityConfigured()) {
    return { services: [], settings: null };
  }

  try {
    const [services, settings] = await Promise.all([
      client.fetch<SanityService[]>(allServicesQuery),
      client.fetch<SanitySiteSettings>(getSiteSettingsQuery),
    ]);
    return { services: services || [], settings };
  } catch (error) {
    console.error("Error fetching services data:", error);
    return { services: [], settings: null };
  }
}

// Fallback placeholder services when no data from Sanity
const placeholderServices: SanityService[] = [
  {
    _id: "placeholder-1",
    title: "Voice Lessons",
    slug: { current: "voice-lessons" },
    icon: "voice",
    shortDescription:
      "Private voice lessons for singers and performers of all levels. Whether you're preparing for an audition, working on technique, or exploring your vocal range, I offer personalized instruction to help you find your voice.",
    features: [
      "Technique & breath support",
      "Repertoire coaching",
      "Audition preparation",
      "Performance confidence",
    ],
    pricing: {
      type: "session",
      amount: 85,
      currency: "USD",
      unit: "60-min session",
    },
  },
  {
    _id: "placeholder-2",
    title: "Acting Coaching",
    slug: { current: "acting-coaching" },
    icon: "acting",
    shortDescription:
      "One-on-one coaching for actors working in theater, film, and television. I help you break down scripts, develop characters, and bring authenticity to every performance.",
    features: [
      "Scene study & script analysis",
      "Character development",
      "On-camera technique",
      "Self-tape coaching",
    ],
    pricing: {
      type: "session",
      amount: 100,
      currency: "USD",
      unit: "60-min session",
    },
    popular: true,
  },
  {
    _id: "placeholder-3",
    title: "Music Direction",
    slug: { current: "music-direction" },
    icon: "music",
    shortDescription:
      "Comprehensive music direction services for theater productions, cabarets, and special events. From vocal arrangements to conducting, I bring musical vision to life.",
    features: [
      "Vocal arrangements",
      "Rehearsal accompaniment",
      "Production consulting",
      "Live performance support",
    ],
    pricing: {
      type: "contact",
    },
  },
];

// Placeholder testimonials
const placeholderTestimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The coaching sessions transformed my approach to auditions. I landed my first Broadway understudy within months of starting lessons.",
    author: "Sarah M.",
    role: "Broadway Performer",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Incredibly supportive and knowledgeable. Every session feels tailored to exactly what I need to work on.",
    author: "James R.",
    role: "Voice Student",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "The music direction for our production was impeccable. True artistry combined with professionalism.",
    author: "Lisa K.",
    role: "Theater Director",
    company: "Community Arts Theater",
    rating: 5,
  },
];

export default async function ServicesPage() {
  const { services, settings } = await getServicesPageData();

  // Use placeholder if no services from Sanity
  const displayServices = services.length > 0 ? services : placeholderServices;
  const isPlaceholder = services.length === 0;

  // Hero banner image
  const heroBannerUrl = settings?.servicesHeroImage?.asset?.url ?? null;
  const heroBannerAlt =
    settings?.servicesHeroImage?.alt ?? "Services page banner";

  return (
    <div className="snap-y snap-mandatory md:snap-none">
      {/* Hero Banner (if image is set) */}
      {heroBannerUrl && (
        <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
          <Image
            src={heroBannerUrl}
            alt={heroBannerAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* Gradient overlay for text readability */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, var(--bg-primary) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)",
            }}
          />
        </section>
      )}

      {/* Hero Section */}
      <section className="section-spacing snap-start border-b border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
              Services
            </p>
            <h1 className="mb-6 font-serif text-content">How I Can Help</h1>
            <p className="text-xl text-content-secondary">
              Professional instruction and coaching tailored to your artistic
              journey.
            </p>
          </div>
        </div>
      </section>

      {/* Placeholder Notice */}
      {isPlaceholder && (
        <section className="container-content pt-12">
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-6 py-4">
            <p className="text-sm text-amber-400">
              <span className="font-semibold">Preview Mode</span> — Add services
              in Sanity Studio to see them here.
            </p>
          </div>
        </section>
      )}

      {/* Services Grid */}
      <section className="section-spacing snap-start">
        <div className="container-content">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {displayServices.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table Section */}
      <section className="section-spacing snap-start border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
              Pricing
            </p>
            <h2 className="mb-4 font-serif text-3xl text-content md:text-4xl">
              Choose Your Path
            </h2>
            <p className="mx-auto max-w-2xl text-content-secondary">
              Flexible options to fit your schedule and goals. All sessions
              include personalized feedback and practice materials.
            </p>
          </div>
          <PricingTable services={displayServices} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-spacing snap-start">
        <div className="container-content">
          <TestimonialCarousel
            testimonials={placeholderTestimonials}
            title="What Students Say"
            subtitle="Testimonials"
            variant="carousel"
            autoRotateInterval={6000}
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-spacing snap-start border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[var(--primary)]">
                FAQ
              </p>
              <h2 className="font-serif text-3xl text-content">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[var(--primary)]/20 bg-surface-secondary/50 p-6 transition-colors hover:border-[var(--primary)]/40">
                <h3 className="mb-2 font-semibold text-content">
                  How do I book a session?
                </h3>
                <p className="text-content-secondary">
                  Simply reach out via email with your goals and availability.
                  I&apos;ll respond within 24-48 hours to discuss your needs and
                  schedule an initial consultation.
                </p>
              </div>

              <div className="rounded-xl border border-[var(--primary)]/20 bg-surface-secondary/50 p-6 transition-colors hover:border-[var(--primary)]/40">
                <h3 className="mb-2 font-semibold text-content">
                  Do you offer virtual sessions?
                </h3>
                <p className="text-content-secondary">
                  Yes! I offer both in-person and virtual sessions via Zoom or
                  other video conferencing platforms. Virtual sessions are
                  available regardless of location.
                </p>
              </div>

              <div className="rounded-xl border border-[var(--primary)]/20 bg-surface-secondary/50 p-6 transition-colors hover:border-[var(--primary)]/40">
                <h3 className="mb-2 font-semibold text-content">
                  What is your cancellation policy?
                </h3>
                <p className="text-content-secondary">
                  I request at least 24 hours notice for cancellations or
                  rescheduling. This allows me to offer the time slot to other
                  clients.
                </p>
              </div>

              <div className="rounded-xl border border-[var(--primary)]/20 bg-surface-secondary/50 p-6 transition-colors hover:border-[var(--primary)]/40">
                <h3 className="mb-2 font-semibold text-content">
                  Do you offer package discounts?
                </h3>
                <p className="text-content-secondary">
                  Yes, I offer discounted rates for lesson packages. Contact me
                  to discuss options that work best for your schedule and
                  budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Section */}
      <section className="section-spacing snap-start">
        <div className="container-content">
          <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--primary)]/20 bg-gradient-to-br from-[var(--primary)]/5 to-surface-secondary/50 p-8 text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10">
              <svg
                className="h-6 w-6 text-[var(--primary)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                />
              </svg>
            </div>
            <h3 className="mb-2 font-serif text-xl text-content">
              Scholarship Opportunities
            </h3>
            <p className="mb-6 text-content-secondary">
              I believe in making quality instruction accessible. A limited
              number of scholarship spots are available each semester for
              students with demonstrated financial need or exceptional talent.
            </p>
            <a
              href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent("Scholarship Inquiry")}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:opacity-80"
            >
              Inquire About Scholarships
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
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="section-spacing snap-start border-t border-stroke-subtle">
        <BigContact
          title="Ready to Get Started?"
          subtitle="Let's discuss how I can support your artistic growth"
          showLocation={false}
          showBackLink={false}
        />
      </section>
    </div>
  );
}
