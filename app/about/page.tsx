import type { Metadata } from "next";
import { MapPin, Briefcase, FileText, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ParallaxImage } from "@/components/ParallaxImage";
import { client, urlFor, isSanityConfigured } from "@/sanity/client";
import {
  getAboutPageQuery,
  getSiteSettingsQuery,
  getMediaKitByCategoryQuery,
} from "@/sanity/lib/queries";
import type {
  SanityAboutPage,
  SanitySiteSettings,
  SanityMediaKitItem,
} from "@/sanity/lib/queries";
import PullQuote from "@/components/PullQuote";
import Signature from "@/components/Signature";
import Timeline from "@/components/Timeline";
import EducationList from "@/components/EducationList";
import SectionHeader from "@/components/SectionHeader";
import ResumeCard from "@/components/ResumeCard";
import LogoCloud from "@/components/LogoCloud";
import BigContact from "@/components/BigContact";
import { GrainOverlay } from "@/components/GrainOverlay";
import { calculateYearsActive } from "@/lib/utils";
import AnimatedBio from "@/components/AnimatedBio";
import AnimatedYearsCounter from "@/components/AnimatedYearsCounter";

/**
 * Default bio content shown when no Sanity bio is configured.
 * Renders as PortableText instead of showing an ugly placeholder.
 */
const getDefaultBioContent = (name: string, location: string) => [
  {
    _type: "block" as const,
    _key: "intro",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "intro-span",
        text: `${name} is a versatile creative professional based in ${location}. With a passion for storytelling and artistic expression, they bring depth and authenticity to every project.`,
        marks: [],
      },
    ],
    markDefs: [],
  },
  {
    _type: "block" as const,
    _key: "body",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "body-span",
        text: "Their journey in the creative arts spans multiple disciplines, from live performance to recorded media. Whether on stage or in the studio, they consistently deliver compelling work that resonates with audiences.",
        marks: [],
      },
    ],
    markDefs: [],
  },
  {
    _type: "block" as const,
    _key: "closing",
    style: "normal",
    children: [
      {
        _type: "span",
        _key: "closing-span",
        text: "Beyond their professional work, they are committed to mentoring emerging artists and contributing to the creative community. They believe in the transformative power of art and its ability to connect people across boundaries.",
        marks: [],
      },
    ],
    markDefs: [],
  },
];

/**
 * Default timeline events shown when no Sanity data is configured.
 * Provides example career highlights to demonstrate the timeline component.
 */
const getDefaultTimelineEvents = () => [
  {
    date: "2023",
    title: "Principal Artist",
    description: "Lead role in major production — Regional Theater Company",
    featured: true,
  },
  {
    date: "2021",
    title: "Graduate Degree",
    description: "Master of Fine Arts — Prestigious Conservatory",
    featured: true,
  },
  {
    date: "2019",
    title: "Professional Debut",
    description: "First professional engagement — National Touring Company",
    featured: false,
  },
];

/**
 * Default education items shown when no Sanity data is configured.
 */
const getDefaultEducationItems = () => [
  {
    institution: "Prestigious Conservatory",
    degree: "Master of Fine Arts",
    field: "Performance",
    year: "2021",
    location: "New York, NY",
  },
  {
    institution: "State University",
    degree: "Bachelor of Arts",
    field: "Theater & Music",
    year: "2018",
    location: "Los Angeles, CA",
  },
];

/**
 * Default affiliations/organizations shown when no Sanity data is configured.
 */
const getDefaultAffiliations = () => [
  { name: "National Theater Guild" },
  { name: "Regional Arts Council" },
  { name: "Professional Artists Union" },
  { name: "Creative Ensemble" },
];

async function getAboutData(): Promise<{
  about: SanityAboutPage | null;
  settings: SanitySiteSettings | null;
  bioDownload: SanityMediaKitItem | null;
}> {
  if (!isSanityConfigured()) {
    return { about: null, settings: null, bioDownload: null };
  }

  try {
    const [about, settings, bioItems] = await Promise.all([
      client.fetch<SanityAboutPage>(getAboutPageQuery),
      client.fetch<SanitySiteSettings>(getSiteSettingsQuery),
      client.fetch<SanityMediaKitItem[]>(getMediaKitByCategoryQuery, {
        category: "bio",
      }),
    ]);
    return {
      about,
      settings,
      bioDownload: bioItems?.[0] || null,
    };
  } catch (error) {
    console.error("Error fetching about data:", error);
    return { about: null, settings: null, bioDownload: null };
  }
}

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteConfig.name} - ${siteConfig.bio}`,
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

// ISR: Revalidate every minute for fresh content
export const revalidate = 60;

export default async function AboutPage() {
  const { about, settings, bioDownload } = await getAboutData();

  const hasHeadshot = about?.headshot?.asset?.url;
  const headshotUrl = hasHeadshot
    ? urlFor(about.headshot)
        .width(600)
        .height(800)
        .fit("crop")
        .focalPoint(
          about.headshot.hotspot?.x ?? 0.5,
          about.headshot.hotspot?.y ?? 0.3, // Default to upper third for faces
        )
        .url()
    : null;

  // Calculate years active
  const yearsActive = about?.careerStart
    ? calculateYearsActive(about.careerStart)
    : null;

  // Transform highlights for Timeline component (use defaults if no Sanity data)
  const timelineEvents = about?.highlights?.length
    ? about.highlights.map((h) => ({
        date: h.year,
        title: h.title,
        description: h.subtitle
          ? `${h.subtitle}${h.description ? ` — ${h.description}` : ""}`
          : h.description,
        featured: h.isHighlight,
      }))
    : getDefaultTimelineEvents();

  // Transform education for EducationList component (use defaults if no Sanity data)
  const educationItems = about?.education?.length
    ? about.education.map((e) => ({
        institution: e.institution,
        degree: e.degree,
        field: e.field,
        year: e.year,
        location: e.location,
        honors: e.honors,
        logo: e.logoUrl,
      }))
    : getDefaultEducationItems();

  // Transform affiliations for LogoCloud component (use defaults if no Sanity data)
  const affiliationItems = about?.affiliations?.length
    ? about.affiliations.map((a) => ({
        name: a.name,
        logo: a.logo,
        href: a.href,
      }))
    : getDefaultAffiliations();

  return (
    <>
      {/* Grain texture overlay for visual depth */}
      <GrainOverlay fixed opacity={0.03} />

      {/* Hero Section */}
      <section className="section-spacing border-b border-stroke-subtle pt-32 md:pt-28">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-content-muted">
              About
            </p>
            <h1 className="mb-3 font-serif text-4xl text-content md:text-5xl">
              {settings?.siteName || siteConfig.name}
            </h1>
            <p className="text-lg text-content-secondary md:text-xl">
              {about?.headline || siteConfig.tagline || siteConfig.bio}
            </p>
          </div>
        </div>
      </section>

      {/* Bio Section with Sticky Sidebar */}
      <section className="section-spacing">
        <div className="container-content">
          {/* Mobile: Image first (small circular), then content */}
          {/* Desktop: Sticky sidebar on left, scrolling content on right */}
          <div className="flex flex-col gap-12 lg:grid lg:grid-cols-5 lg:items-start lg:gap-16">
            {/* Mobile Headshot - Small circular version shown before bio on mobile only */}
            <div className="lg:hidden">
              <div className="relative mx-auto w-[50%] max-w-[200px]">
                {/* Ambient glow */}
                <div
                  className="pointer-events-none absolute -inset-4 rounded-full opacity-30 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(ellipse, var(--primary) 0%, transparent 60%)",
                  }}
                  aria-hidden="true"
                />
                {/* Circular image */}
                <div className="relative aspect-square overflow-hidden rounded-full border-2 border-[var(--primary)]/50 bg-surface-secondary shadow-xl shadow-black/50">
                  {headshotUrl && about?.headshot ? (
                    <ParallaxImage
                      src={headshotUrl}
                      alt={about.headshot.alt || siteConfig.name}
                      priority
                      placeholder={
                        about.headshot.asset?.metadata?.lqip ? "blur" : "empty"
                      }
                      blurDataURL={about.headshot.asset?.metadata?.lqip}
                      speed={0}
                      scale={false}
                      grayscaleOnHover={true}
                      containerClassName="h-full w-full"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg
                        className="h-12 w-12 text-content-muted"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                        />
                      </svg>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-stroke" />
                </div>
              </div>
            </div>

            {/* Main Content - Bio (scrolling on desktop) */}
            <div className="lg:col-span-3 lg:order-2">
              {/* Pull Quote */}
              {about?.quote?.text && (
                <div className="mb-8">
                  <PullQuote
                    text={about.quote.text}
                    attribution={about.quote.attribution}
                    animate={false}
                  />
                </div>
              )}

              {/* Section Header with Gold Line */}
              <SectionHeader title="The Story" align="left" className="mb-12" />

              {/* Bio content with fade-in-up stagger animation and drop cap */}
              <AnimatedBio
                content={
                  about?.fullBio ||
                  getDefaultBioContent(
                    settings?.siteName || siteConfig.name,
                    settings?.location || siteConfig.location,
                  )
                }
                className="max-w-prose first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[var(--primary)]"
              />

              {/* Signature - personal touch at the end of bio */}
              <div className="mt-10">
                <Signature
                  src={about?.signatureUrl}
                  name={settings?.siteName || siteConfig.name}
                  className="opacity-70"
                />
              </div>

              {/* Download Resume Button - Full width on mobile */}
              {bioDownload?.fileUrl && (
                <div
                  className="mt-10 flex flex-col gap-4 rounded-xl border border-stroke p-4 transition-all duration-300 [@media(hover:hover)]:hover:border-[var(--primary)]/50"
                  style={{ backgroundColor: "rgba(10, 10, 10, 0.8)" }}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-surface-tertiary ring-1 ring-stroke">
                      <FileText className="h-6 w-6 text-[var(--primary)]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-lg font-semibold text-content">
                        {bioDownload.title || "Professional Bio"}
                      </h3>
                      {bioDownload.description && (
                        <p className="mt-0.5 text-sm text-content-muted">
                          {bioDownload.description}
                        </p>
                      )}
                    </div>
                  </div>
                  {/* Full width button on mobile */}
                  <a
                    href={bioDownload.fileUrl}
                    download
                    className="btn-primary group relative flex w-full items-center justify-center gap-2 overflow-hidden px-6 py-4 text-base"
                  >
                    <FileText className="h-5 w-5 flex-shrink-0" />
                    <Download className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-y-0.5 group-hover:animate-bounce" />
                    <span>Download Resume</span>
                    <span
                      className="absolute inset-0 translate-y-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              )}
            </div>

            {/* Sidebar - Sticky Image with At a Glance (desktop only for image) */}
            <div className="lg:col-span-2 lg:order-1 lg:sticky lg:top-24">
              {/* Floating Image with gold frame and grayscale-to-color effect - Hidden on mobile */}
              <div className="relative mx-auto hidden w-full max-w-sm lg:mx-0 lg:block">
                {/* Spotlight gradient behind image - large ambient glow */}
                <div
                  className="pointer-events-none absolute -inset-12 -z-10 opacity-20 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 30%, var(--primary) 0%, rgba(var(--primary-rgb), 0.3) 40%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
                {/* Secondary inner glow for depth */}
                <div
                  className="pointer-events-none absolute -inset-4 rounded-3xl opacity-40 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(ellipse, var(--primary) 0%, transparent 60%)",
                  }}
                  aria-hidden="true"
                />
                {/* Gold border offset frame */}
                <div
                  className="absolute bottom-[-8px] left-2 right-[-8px] top-2 rounded-2xl border border-[var(--primary)]"
                  aria-hidden="true"
                />
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-stroke bg-surface-secondary shadow-2xl shadow-black/50">
                  {headshotUrl && about?.headshot ? (
                    <ParallaxImage
                      src={headshotUrl}
                      alt={about.headshot.alt || siteConfig.name}
                      priority
                      placeholder={
                        about.headshot.asset?.metadata?.lqip ? "blur" : "empty"
                      }
                      blurDataURL={about.headshot.asset?.metadata?.lqip}
                      speed={0.2}
                      scale={true}
                      grayscaleOnHover={true}
                      containerClassName="h-full w-full"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-stroke">
                          <svg
                            className="h-10 w-10 text-content-muted"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1}
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                            />
                          </svg>
                        </div>
                        <p className="text-sm text-content-muted">Headshot</p>
                      </div>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-stroke" />
                </div>
                {about?.headshot?.caption && (
                  <p className="mt-3 text-center text-sm text-content-muted">
                    {about.headshot.caption}
                  </p>
                )}
              </div>

              {/* At a Glance Section */}
              <div className="mt-8 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
                  At a Glance
                </h3>

                {/* Years Active - Animated counter (if career start is set) */}
                {yearsActive && (
                  <AnimatedYearsCounter
                    years={yearsActive}
                    label="Experience"
                    showIcon={true}
                    iconVariant="calendar"
                    size="md"
                  />
                )}

                {/* Location badge */}
                <div className="flex items-center gap-3 rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-tertiary">
                    <MapPin className="h-5 w-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-content-muted">
                      Based in
                    </p>
                    <p className="text-lg text-content">
                      {settings?.location || siteConfig.location}
                    </p>
                  </div>
                </div>

                {/* Primary Discipline badge */}
                {siteConfig.role && siteConfig.role.length > 0 && (
                  <div className="flex items-center gap-3 rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-tertiary">
                      <Briefcase className="h-5 w-5 text-[var(--primary)]" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-content-muted">
                        Primary Discipline
                      </p>
                      <p className="text-lg text-content">
                        {siteConfig.role[0]}
                      </p>
                    </div>
                  </div>
                )}

                {/* Availability badge */}
                <div className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-green-400/70">
                      Status
                    </p>
                    <p className="font-medium text-green-400">
                      Available for Engagements
                    </p>
                  </div>
                </div>

                {/* Skills/Specialties preview */}
                {about?.skills && about.skills.length > 0 && (
                  <div className="rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-4">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-content-muted">
                      Specialties
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {about.skills.slice(0, 5).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-stroke bg-surface-tertiary px-3 py-1 text-sm text-content-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Highlights Timeline */}
      {timelineEvents && timelineEvents.length > 0 && (
        <section className="section-spacing border-t border-stroke-subtle">
          <div className="container-content">
            <div className="mx-auto max-w-4xl">
              {/* Gold line separator */}
              <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
              <h2 className="mb-12 text-center font-serif text-3xl text-content">
                Career Highlights
              </h2>
              <Timeline events={timelineEvents} alternating />
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {about?.skills && about.skills.length > 5 && (
        <section className="section-spacing border-t border-stroke-subtle">
          <div className="container-content">
            <div className="mx-auto max-w-3xl">
              {/* Gold line separator */}
              <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
              <h2 className="mb-8 text-center font-serif text-3xl text-content">
                Skills & Expertise
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {about.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-stroke bg-surface-secondary/50 px-4 py-2 text-sm text-content-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Organizations Worked With (Logo Cloud) */}
      {affiliationItems && affiliationItems.length > 0 && (
        <section className="section-spacing border-t border-stroke-subtle">
          <div className="container-content">
            <div className="mx-auto max-w-4xl">
              {/* Gold line separator */}
              <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
              <h2 className="mb-8 text-center font-serif text-3xl text-content">
                Organizations Worked With
              </h2>
              <LogoCloud
                items={affiliationItems}
                variant="grid"
                showNames={true}
                animate
              />
            </div>
          </div>
        </section>
      )}

      {/* Education Section (with logos) */}
      {educationItems && educationItems.length > 0 && (
        <section className="section-spacing border-t border-stroke-subtle">
          <div className="container-content">
            <div className="mx-auto max-w-3xl">
              {/* Gold line separator */}
              <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
              <h2 className="mb-8 text-center font-serif text-3xl text-content">
                Education
              </h2>
              <EducationList
                items={educationItems}
                variant="cards"
                showLogos
                animate
              />
            </div>
          </div>
        </section>
      )}

      {/* Resume Sections */}
      {about?.resumeSections && about.resumeSections.length > 0 && (
        <section className="section-spacing border-t border-stroke-subtle">
          <div className="container-content">
            <div className="mx-auto max-w-3xl">
              {/* Gold line separator */}
              <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
              <h2 className="mb-8 text-center font-serif text-3xl text-content">
                Experience & Credits
              </h2>

              <div className="space-y-10">
                {about.resumeSections.map((section) => (
                  <div key={section.sectionTitle}>
                    <h3 className="mb-4 border-b border-[var(--primary)]/30 pb-2 text-lg font-semibold text-content">
                      {section.sectionTitle}
                    </h3>
                    <div className="space-y-4">
                      {section.items?.map((item, index) => (
                        <div
                          key={`${item.title}-${index}`}
                          className="rounded-lg border border-stroke-subtle bg-surface-secondary/50 p-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="font-medium text-content">
                                {item.title}
                              </p>
                              <p className="text-sm text-content-secondary">
                                {item.organization}
                              </p>
                            </div>
                            {item.year && (
                              <span className="text-sm text-content-muted">
                                {item.year}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-2 text-sm text-content-secondary">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Training Section (legacy - fallback if no education with logos) */}
      {about?.training &&
        about.training.length > 0 &&
        (!educationItems || educationItems.length === 0) && (
          <section className="section-spacing border-t border-stroke-subtle">
            <div className="container-content">
              <div className="mx-auto max-w-3xl">
                {/* Gold line separator */}
                <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
                <h2 className="mb-8 text-center font-serif text-3xl text-content">
                  Training & Education
                </h2>

                <div className="space-y-4">
                  {about.training.map((item, index) => (
                    <div
                      key={`${item.institution}-${index}`}
                      className="rounded-lg border border-stroke-subtle bg-surface-secondary/50 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-content">
                            {item.program}
                          </p>
                          <p className="text-sm text-content-secondary">
                            {item.institution}
                          </p>
                          {item.honors && (
                            <p className="mt-1 text-sm italic text-[var(--primary)]/80">
                              {item.honors}
                            </p>
                          )}
                        </div>
                        {item.year && (
                          <span className="text-sm text-content-muted">
                            {item.year}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

      {/* Resume Section - Always show ResumeCard with download + LinkedIn */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-2xl">
            {/* Gold line separator */}
            <div className="mx-auto mb-8 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)]" />
            <h2 className="mb-8 text-center font-serif text-3xl text-content">
              Resume & Background
            </h2>

            <ResumeCard
              title="Professional Resume"
              description={`Download ${siteConfig.name.split(" ")[0]}'s professional background and experience`}
              mainBio={{
                label: "Creative Bio",
                content: settings?.bio || siteConfig.bio,
              }}
              alternateBio={{
                label: "Alternate Bio",
                content: `${siteConfig.name} brings a unique blend of creativity and professionalism to every project. With a background spanning multiple disciplines and a passion for excellence, they deliver results that exceed expectations.`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Contact CTA Section - BigContact with massive email */}
      <section className="section-spacing border-t border-stroke-subtle">
        <BigContact
          title="Let's Work Together"
          subtitle="Available for performances, collaborations, and creative projects"
          showAvailability={true}
          availabilityText="Currently accepting bookings"
          showLocation={true}
          showBackLink={false}
          className="py-12 md:py-16"
        />
      </section>
    </>
  );
}
