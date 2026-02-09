import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Calendar, Clock, CheckCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { client, isSanityConfigured } from "@/sanity/client";
import {
  getContactPageQuery,
  getSiteSettingsQuery,
  type SanityContactPage,
  type SanitySiteSettings,
} from "@/sanity/lib/queries";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}. Available for bookings, collaborations, teaching, and general inquiries.`,
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

async function getContactData(): Promise<{
  contact: SanityContactPage | null;
  settings: SanitySiteSettings | null;
}> {
  if (!isSanityConfigured()) {
    return { contact: null, settings: null };
  }

  try {
    const [contact, settings] = await Promise.all([
      client.fetch<SanityContactPage>(getContactPageQuery),
      client.fetch<SanitySiteSettings>(getSiteSettingsQuery),
    ]);
    return { contact, settings };
  } catch (error) {
    console.error("Error fetching contact data:", error);
    return { contact: null, settings: null };
  }
}

/**
 * Response time text based on current day/time
 * Shows faster response during business hours
 */
function getResponseTimeText(): string {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  // Weekend
  if (day === 0 || day === 6) {
    return "48-72 hours";
  }

  // Business hours (9 AM - 6 PM)
  if (hour >= 9 && hour < 18) {
    return "a few hours";
  }

  // Evening/night
  return "24 hours";
}

/**
 * Agency Sidebar Component
 * Shows booking availability and quick contact options
 */
function AgencySidebar({
  isBookingOpen,
  expectations,
}: {
  isBookingOpen: boolean;
  expectations?: string[];
}) {
  const defaultExpectations = [
    "Confirmation email within 24 hours",
    "Detailed response to your inquiry",
    "Clear next steps for collaboration",
  ];
  const displayExpectations = expectations?.length
    ? expectations
    : defaultExpectations;
  return (
    <aside className="rounded-2xl border border-white/5 bg-zinc-900/50 p-6 lg:p-8">
      <div className="space-y-8">
        {/* Booking Status */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Calendar
              className="h-5 w-5 text-[var(--primary)]"
              aria-hidden="true"
            />
            <h3 className="font-medium text-white">Booking Status</h3>
          </div>
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
              isBookingOpen
                ? "bg-green-500/10 text-green-400"
                : "bg-amber-500/10 text-amber-400"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isBookingOpen ? "animate-pulse bg-green-400" : "bg-amber-400"
              }`}
              aria-hidden="true"
            />
            {isBookingOpen ? "Accepting New Projects" : "Limited Availability"}
          </div>
          <p className="mt-3 text-sm text-zinc-500">
            {isBookingOpen
              ? "Currently available for bookings and collaborations."
              : "Currently focused on existing commitments. Still accepting select inquiries."}
          </p>
        </div>

        {/* Response Time */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Clock
              className="h-5 w-5 text-[var(--primary)]"
              aria-hidden="true"
            />
            <h3 className="font-medium text-white">Response Time</h3>
          </div>
          <p className="text-sm text-zinc-400">
            Typically responds within{" "}
            <span className="font-medium text-white">
              {getResponseTimeText()}
            </span>
          </p>
        </div>

        {/* What to Expect */}
        <div>
          <h3 className="mb-4 font-medium text-white">What to Expect</h3>
          <ul className="space-y-3">
            {displayExpectations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-zinc-400"
              >
                <CheckCircle
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--primary)]"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="border-t border-white/5 pt-6">
          <h3 className="mb-4 font-medium text-white">Quick Links</h3>
          <div className="space-y-2">
            <Link
              href="/services"
              className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-white/10 hover:bg-white/10"
            >
              View Services
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-white/10 hover:bg-white/10"
            >
              Learn About Me
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default async function ContactPage() {
  const { contact, settings } = await getContactData();

  // Use Sanity data or fallbacks
  const isBookingOpen = settings?.bookingOpen ?? true;
  const responseTime = getResponseTimeText();
  const headline = contact?.headline || "Let's Work Together";
  const subheadline =
    contact?.subheadline ||
    "Whether you're looking for a collaborator, instructor, or just want to say hello, I'd love to hear from you.";
  const formTitle = contact?.formSettings?.title || "Send a Message";

  // Hero banner
  const heroBannerUrl = contact?.heroImage?.asset?.url ?? null;
  const heroBannerAlt = contact?.heroImage?.alt ?? "Contact page banner";

  return (
    <>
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
      <section className="section-spacing border-b border-white/5">
        <div className="container-content">
          {/* Breadcrumb */}
          <nav
            className="mb-8 flex items-center gap-2 text-sm text-zinc-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors hover:text-zinc-300">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-zinc-300" aria-current="page">
              Contact
            </span>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Get in Touch
            </p>
            <h1 className="mb-6 font-serif text-white">{headline}</h1>
            <p className="text-xl text-zinc-300">{subheadline}</p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Main Form Column */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-white/5 bg-zinc-900/30 p-6 md:p-8 lg:p-10">
                <h2 className="mb-2 font-serif text-2xl text-white">
                  {formTitle}
                </h2>
                <p className="mb-8 text-zinc-400">
                  Fill out the form below and I&apos;ll get back to you as soon
                  as possible.
                </p>

                <ContactForm />
              </div>

              {/* Contact Info Below Form on Mobile */}
              <div className="mt-10 lg:hidden">
                <div className="rounded-2xl border border-white/5 bg-zinc-900/30 p-6">
                  <h2 className="mb-6 font-serif text-xl text-white">
                    Contact Information
                  </h2>
                  <ContactInfo responseTime={responseTime} />
                </div>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="space-y-8">
              {/* Desktop Contact Info */}
              <div className="hidden lg:block">
                <div className="rounded-2xl border border-white/5 bg-zinc-900/30 p-6 lg:p-8">
                  <h2 className="mb-6 font-serif text-xl text-white">
                    Contact Information
                  </h2>
                  <ContactInfo responseTime={responseTime} />
                </div>
              </div>

              {/* Agency Sidebar */}
              <AgencySidebar
                isBookingOpen={isBookingOpen}
                expectations={contact?.expectations}
              />

              {/* Alternate Contact (if enabled) */}
              {contact?.alternateContact?.enabled && (
                <div className="rounded-2xl border border-white/5 bg-zinc-900/50 p-6 lg:p-8">
                  <h3 className="mb-4 font-medium text-white">
                    {contact.alternateContact.title || "For Booking Inquiries"}
                  </h3>
                  <div className="space-y-2 text-sm text-zinc-400">
                    {contact.alternateContact.name && (
                      <p className="font-medium text-zinc-300">
                        {contact.alternateContact.name}
                      </p>
                    )}
                    {contact.alternateContact.company && (
                      <p>{contact.alternateContact.company}</p>
                    )}
                    {contact.alternateContact.email && (
                      <a
                        href={`mailto:${contact.alternateContact.email}`}
                        className="block text-[var(--primary)] transition-colors hover:opacity-80"
                      >
                        {contact.alternateContact.email}
                      </a>
                    )}
                    {contact.alternateContact.phone && (
                      <a
                        href={`tel:${contact.alternateContact.phone.replace(/\D/g, "")}`}
                        className="block transition-colors hover:text-zinc-300"
                      >
                        {contact.alternateContact.phone}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 font-serif text-2xl text-white">
              Prefer Email Directly?
            </h2>
            <p className="mb-6 text-zinc-400">
              If you prefer, you can always reach me directly at my email
              address.
            </p>
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="text-lg font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-light)]"
            >
              {siteConfig.links.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
