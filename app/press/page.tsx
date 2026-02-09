import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Press | ${siteConfig.name}`,
  description: `Press coverage, reviews, and media mentions for ${siteConfig.name}.`,
  alternates: {
    canonical: `${siteConfig.url}/press`,
  },
};

interface PressClipping {
  id: string;
  publication: string;
  title: string;
  excerpt?: string;
  date: string;
  url?: string;
  logo?: string;
  featured?: boolean;
}

// Placeholder press clippings - replace with CMS data
const pressClippings: PressClipping[] = [
  {
    id: "1",
    publication: "Publication Name",
    title: "Featured Article Title Goes Here",
    excerpt:
      "A brief excerpt from the article that highlights the key points and gives readers context about the coverage.",
    date: "2024-01-15",
    featured: true,
  },
  {
    id: "2",
    publication: "Another Publication",
    title: "Review or Interview Title",
    excerpt: "Another excerpt describing the coverage or interview content.",
    date: "2023-11-20",
  },
  {
    id: "3",
    publication: "Industry Magazine",
    title: "Industry Feature Story",
    excerpt: "Coverage of work or achievements in the industry.",
    date: "2023-09-05",
  },
];

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PressCard({ clipping }: { clipping: PressClipping }) {
  const content = (
    <article
      className={`group rounded-2xl border p-6 transition-all duration-300 hover:bg-zinc-900/50 ${
        clipping.featured
          ? "border-[var(--primary)]/30 bg-gradient-to-br from-[var(--primary)]/5 to-zinc-900/30"
          : "border-white/5 bg-zinc-900/30"
      }`}
    >
      {/* Publication Logo Placeholder */}
      {clipping.logo ? (
        <Image
          src={clipping.logo}
          alt={clipping.publication}
          width={120}
          height={40}
          className="mb-4 h-8 w-auto object-contain opacity-60 grayscale transition-all group-hover:opacity-100 group-hover:grayscale-0"
        />
      ) : (
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-zinc-500">
          {clipping.publication}
        </p>
      )}

      {/* Featured Badge */}
      {clipping.featured && (
        <span className="mb-3 inline-flex items-center gap-1 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-2 py-0.5 text-xs font-medium text-[var(--primary)]">
          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          Featured
        </span>
      )}

      {/* Title */}
      <h3 className="mb-2 font-serif text-xl text-white transition-colors group-hover:text-[var(--primary)]">
        {clipping.title}
      </h3>

      {/* Excerpt */}
      {clipping.excerpt && (
        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-zinc-400">
          {clipping.excerpt}
        </p>
      )}

      {/* Date and Link */}
      <div className="flex items-center justify-between">
        <time className="text-xs text-zinc-500" dateTime={clipping.date}>
          {formatDate(clipping.date)}
        </time>
        {clipping.url && (
          <span className="inline-flex items-center gap-1 text-sm text-[var(--primary)] transition-colors">
            Read Article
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
                d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
              />
            </svg>
          </span>
        )}
      </div>
    </article>
  );

  if (clipping.url) {
    return (
      <a href={clipping.url} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return content;
}

export default function PressPage() {
  const featuredClippings = pressClippings.filter((c) => c.featured);
  const otherClippings = pressClippings.filter((c) => !c.featured);

  return (
    <>
      {/* Hero Section */}
      <section className="section-spacing border-b border-white/5">
        <div className="container-content">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Press & Media
            </p>
            <h1 className="mb-6 font-serif text-white">In the News</h1>
            <p className="text-xl text-zinc-300">
              Reviews, interviews, and media coverage.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Clippings */}
      {featuredClippings.length > 0 && (
        <section className="section-spacing">
          <div className="container-content">
            <h2 className="mb-8 text-center font-serif text-2xl text-white">
              Featured Coverage
            </h2>
            <div className="mx-auto max-w-3xl">
              {featuredClippings.map((clipping) => (
                <PressCard key={clipping.id} clipping={clipping} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Clippings */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <h2 className="mb-8 text-center font-serif text-2xl text-white">
            All Press
          </h2>

          {pressClippings.length === 0 ? (
            <div className="mx-auto max-w-md text-center">
              <p className="text-zinc-400">Press clippings coming soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherClippings.map((clipping) => (
                <PressCard key={clipping.id} clipping={clipping} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Press Kit Section */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 font-serif text-2xl text-white">Press Kit</h2>
            <p className="mb-8 text-zinc-400">
              For media inquiries, interviews, or high-resolution assets, please
              get in touch.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent("Press Inquiry")}`}
                className="btn-primary"
              >
                Contact for Press Kit
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                View Bio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-content">
          <div className="rounded-2xl border border-white/5 bg-zinc-900/30 px-8 py-12 text-center">
            <h2 className="mb-4 font-serif text-2xl text-white">
              Media Inquiries
            </h2>
            <p className="mx-auto mb-6 max-w-lg text-zinc-400">
              For interviews, reviews, or collaboration opportunities, please
              reach out.
            </p>
            <a
              href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent("Media Inquiry")}`}
              className="btn-primary"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
