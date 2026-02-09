import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Teaching",
  description: `Private lessons, masterclasses, and workshops with ${siteConfig.name}. Learn from an experienced professional musician.`,
  alternates: {
    canonical: `${siteConfig.url}/teaching`,
  },
};

// Teaching resources/PDFs configuration
const teachingResources = [
  {
    id: "practice-guide",
    title: "Practice Guide",
    description: "Effective practice strategies for musicians of all levels",
    fileUrl: "/downloads/practice-guide.pdf",
    fileSize: "2.1 MB",
    category: "Fundamentals",
  },
  {
    id: "warm-up-routines",
    title: "Daily Warm-Up Routines",
    description: "15-30 minute warm-up exercises for brass/voice",
    fileUrl: "/downloads/warm-up-routines.pdf",
    fileSize: "1.4 MB",
    category: "Exercises",
  },
  {
    id: "audition-prep",
    title: "Audition Preparation Checklist",
    description: "Step-by-step guide to preparing for auditions",
    fileUrl: "/downloads/audition-prep.pdf",
    fileSize: "890 KB",
    category: "Performance",
  },
  {
    id: "repertoire-list",
    title: "Recommended Repertoire",
    description: "Curated list of repertoire by level and style",
    fileUrl: "/downloads/repertoire-list.pdf",
    fileSize: "1.2 MB",
    category: "Repertoire",
  },
];

const lessonTypes = [
  {
    title: "Private Lessons",
    description:
      "One-on-one instruction tailored to your goals, whether you're preparing for auditions, working on technique, or exploring new repertoire.",
    features: [
      "Personalized curriculum",
      "Flexible scheduling",
      "In-person or virtual",
      "All skill levels welcome",
    ],
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        />
      </svg>
    ),
  },
  {
    title: "Masterclasses",
    description:
      "Group learning environment where students perform and receive feedback. Available for schools, festivals, and music programs.",
    features: [
      "Performance coaching",
      "Group feedback sessions",
      "Q&A discussions",
      "Repertoire exploration",
    ],
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
        />
      </svg>
    ),
  },
  {
    title: "Workshops",
    description:
      "Focused sessions on specific topics like audition preparation, stage presence, breathing techniques, or music theory.",
    features: [
      "Topic-specific",
      "Hands-on exercises",
      "Take-home materials",
      "Small group settings",
    ],
    icon: (
      <svg
        className="h-8 w-8"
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
    ),
  },
];

export default function TeachingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="section-spacing border-b border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-content-muted">
              Teaching & Instruction
            </p>
            <h1 className="mb-6 font-serif text-content">Learn With Me</h1>
            <p className="text-xl text-content-secondary">
              Personalized instruction for musicians at all levels. Whether
              you&apos;re just starting out or preparing for professional
              auditions, I&apos;m here to help you grow.
            </p>
          </div>
        </div>
      </section>

      {/* Lesson Types */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="grid gap-8 md:grid-cols-3">
            {lessonTypes.map((lesson) => (
              <article
                key={lesson.title}
                className="group rounded-2xl border border-stroke-subtle bg-surface-secondary/50 p-8 transition-all duration-300 hover:border-[var(--border-hover)] hover:bg-surface-secondary/50"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-stroke text-[var(--primary)] transition-colors group-hover:border-[var(--primary)]/50">
                  {lesson.icon}
                </div>
                <h2 className="mb-4 font-serif text-2xl text-content">
                  {lesson.title}
                </h2>
                <p className="mb-6 leading-relaxed text-content-secondary">
                  {lesson.description}
                </p>
                <ul className="space-y-2">
                  {lesson.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-content-secondary"
                    >
                      <svg
                        className="h-4 w-4 text-[var(--primary)]"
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
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Resources / PDF Downloads */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-4 text-center font-serif text-3xl text-content">
              Free Resources
            </h2>
            <p className="mb-10 text-center text-content-secondary">
              Download these free teaching materials to support your practice.
            </p>

            <div className="space-y-4">
              {teachingResources.map((resource) => (
                <div
                  key={resource.id}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-5 transition-all hover:border-stroke"
                >
                  <div className="flex items-center gap-4">
                    {/* PDF Icon */}
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                      <svg
                        className="h-6 w-6 text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-content">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-content-secondary">
                        {resource.description}
                      </p>
                      <div className="mt-1 flex items-center gap-3 text-xs text-content-muted">
                        <span className="rounded-full bg-surface-secondary/30 px-2 py-0.5">
                          {resource.category}
                        </span>
                        <span>{resource.fileSize}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={resource.fileUrl}
                    download
                    className="flex-shrink-0 rounded-lg border border-stroke bg-surface-secondary/30 px-4 py-2 text-sm font-medium text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/10 hover:text-content"
                  >
                    <span className="flex items-center gap-2">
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
                      <span className="hidden sm:inline">Download</span>
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-spacing border-t border-stroke-subtle">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-10 font-serif text-3xl text-content">
              What Students Say
            </h2>
            <blockquote className="relative">
              <div className="absolute -left-4 -top-4 font-serif text-6xl text-[var(--primary)]/20">
                &ldquo;
              </div>
              <p className="relative z-10 font-serif text-xl leading-relaxed text-content">
                The lessons have completely transformed my approach to practice
                and performance. I&apos;ve grown more in the past year than in
                the previous five.
              </p>
              <footer className="mt-6 text-content-secondary">
                — Current Student, Conservatory Applicant
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-content">
          <div className="rounded-2xl border border-stroke-subtle bg-surface-secondary/50 px-8 py-12 text-center md:px-16">
            <h2 className="mb-4 font-serif text-2xl text-content md:text-3xl">
              Ready to Start Learning?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-content-secondary">
              Get in touch to discuss your goals and schedule a trial lesson.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent("Teaching Inquiry")}`}
                className="btn-primary"
              >
                Schedule a Lesson
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-stroke px-6 py-3 text-sm font-medium text-content-secondary transition-colors hover:border-[var(--primary)]/50 hover:text-content"
              >
                View All Services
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
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
