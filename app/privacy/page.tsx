import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `Privacy policy and data handling practices for ${siteConfig.name}`,
};

/**
 * Privacy Policy Page
 * Standard privacy policy for portfolio/creative professional sites
 */
export default function PrivacyPage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#050505]">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="mb-12">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-[var(--primary)]"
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
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            Back to Home
          </Link>
          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-zinc-400">Last updated: {currentDate}</p>
        </header>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">Introduction</h2>
            <p className="text-zinc-300 leading-relaxed">
              This Privacy Policy describes how {siteConfig.name}{" "}
              (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects,
              uses, and shares information when you visit our website at{" "}
              {siteConfig.url}. We are committed to protecting your privacy and
              being transparent about our data practices.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Information We Collect
            </h2>
            <h3 className="mb-2 mt-6 text-lg font-semibold text-white">
              Information You Provide
            </h3>
            <p className="text-zinc-300 leading-relaxed">
              We may collect information you voluntarily provide when you:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-300">
              <li>Contact us via email or contact forms</li>
              <li>Subscribe to newsletters or updates</li>
              <li>Request information about services</li>
              <li>Interact with our social media profiles</li>
            </ul>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-white">
              Automatically Collected Information
            </h3>
            <p className="text-zinc-300 leading-relaxed">
              When you visit our website, we may automatically collect certain
              information, including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-300">
              <li>Device information (browser type, operating system)</li>
              <li>IP address and approximate location</li>
              <li>Pages visited and time spent on site</li>
              <li>Referring website or source</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">
              How We Use Your Information
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              We use the information we collect to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-300">
              <li>Respond to your inquiries and requests</li>
              <li>Improve our website and services</li>
              <li>Send communications you&apos;ve requested</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Protect against fraud and unauthorized access</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Cookies and Tracking
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              We may use cookies and similar tracking technologies to enhance
              your experience on our website. These may include:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-300">
              <li>
                <strong>Essential cookies:</strong> Required for basic site
                functionality
              </li>
              <li>
                <strong>Analytics cookies:</strong> Help us understand how
                visitors use our site
              </li>
              <li>
                <strong>Preference cookies:</strong> Remember your settings and
                preferences (like theme)
              </li>
            </ul>
            <p className="mt-4 text-zinc-300 leading-relaxed">
              You can control cookies through your browser settings. Note that
              disabling cookies may affect site functionality.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Third-Party Services
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              Our website may use third-party services that collect information,
              including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-300">
              <li>
                Analytics providers (e.g., Google Analytics, Vercel Analytics)
              </li>
              <li>Hosting providers</li>
              <li>
                Social media platforms (when you interact with embedded content)
              </li>
            </ul>
            <p className="mt-4 text-zinc-300 leading-relaxed">
              These services have their own privacy policies governing their use
              of your information.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Data Security
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              We implement appropriate technical and organizational measures to
              protect your information. However, no method of transmission over
              the Internet is 100% secure, and we cannot guarantee absolute
              security.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">Your Rights</h2>
            <p className="text-zinc-300 leading-relaxed">
              Depending on your location, you may have certain rights regarding
              your personal information, including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-zinc-300">
              <li>Access to your personal information</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of your information</li>
              <li>Objection to certain processing</li>
              <li>Data portability</li>
            </ul>
            <p className="mt-4 text-zinc-300 leading-relaxed">
              To exercise these rights, please contact us using the information
              below.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Changes to This Policy
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new policy on this page
              and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-white">Contact Us</h2>
            <p className="text-zinc-300 leading-relaxed">
              If you have questions about this Privacy Policy or our data
              practices, please contact us at:
            </p>
            <p className="mt-4">
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="text-[var(--primary)] transition-colors hover:opacity-80"
              >
                {siteConfig.links.email}
              </a>
            </p>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-white/5 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-[var(--primary)]"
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
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            Return to Home
          </Link>
        </footer>
      </div>
    </div>
  );
}
