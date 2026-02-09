"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import type { SanityCredit } from "@/sanity/lib/queries";
import ResumeCard from "@/components/ResumeCard";

// Extended credit type with pre-processed image URL
type CreditWithImageUrl = SanityCredit & { imageUrl: string | null };

interface CreditsClientProps {
  credits: CreditWithImageUrl[];
  categories: string[];
  resumeUrl?: string;
}

function getCategoryIcon(category: string | null | undefined) {
  if (!category) return null;
  const lowerCategory = category.toLowerCase();

  if (
    lowerCategory.includes("theater") ||
    lowerCategory.includes("theatre") ||
    lowerCategory.includes("opera")
  ) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
        />
      </svg>
    );
  }

  if (lowerCategory.includes("film") || lowerCategory.includes("movie")) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0118 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0118 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-2.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25M7.125 12h9.75m-9.75 0A1.125 1.125 0 016 10.875M7.125 12C6.504 12 6 12.504 6 13.125m0-2.25C6 11.496 5.496 12 4.875 12M18 10.875c0 .621-.504 1.125-1.125 1.125M18 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m-12 5.25v-5.25m0 5.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125m-12 0v-1.5c0-.621-.504-1.125-1.125-1.125M18 18.375v-5.25m0 5.25v-1.5c0-.621.504-1.125 1.125-1.125M18 13.125v1.5c0 .621.504 1.125 1.125 1.125M18 13.125c0-.621.504-1.125 1.125-1.125M6 13.125v1.5c0 .621-.504 1.125-1.125 1.125M6 13.125C6 12.504 5.496 12 4.875 12m-1.5 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M19.125 12h1.5m0 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h1.5m14.25 0h1.5"
        />
      </svg>
    );
  }

  if (lowerCategory.includes("tv") || lowerCategory.includes("television")) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z"
        />
      </svg>
    );
  }

  if (lowerCategory.includes("concert") || lowerCategory.includes("music")) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
        />
      </svg>
    );
  }

  if (lowerCategory.includes("recording") || lowerCategory.includes("album")) {
    return (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
        />
      </svg>
    );
  }

  // Default icon for other categories
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
      />
    </svg>
  );
}

function getCategoryColor(category: string | null | undefined) {
  if (!category)
    return "bg-surface-tertiary text-content-secondary border-stroke-subtle";
  const lowerCategory = category.toLowerCase();

  if (
    lowerCategory.includes("theater") ||
    lowerCategory.includes("theatre") ||
    lowerCategory.includes("opera")
  ) {
    return "bg-rose-500/10 text-rose-400 border-rose-500/20";
  }
  if (lowerCategory.includes("film") || lowerCategory.includes("movie")) {
    return "bg-violet-500/10 text-violet-400 border-violet-500/20";
  }
  if (lowerCategory.includes("tv") || lowerCategory.includes("television")) {
    return "bg-sky-500/10 text-sky-400 border-sky-500/20";
  }
  if (lowerCategory.includes("concert") || lowerCategory.includes("music")) {
    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  }
  if (lowerCategory.includes("recording") || lowerCategory.includes("album")) {
    return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  }

  // Default color
  return "bg-surface-tertiary text-content-secondary border-stroke-subtle";
}

function formatYearRange(year: number, endYear?: number): string {
  if (endYear && endYear !== year) {
    return `${year}–${endYear}`;
  }
  return String(year);
}

// Image thumbnail with hover expand
function ProductionThumbnail({
  imageUrl,
  alt,
}: {
  imageUrl: string;
  alt: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-10 w-14 flex-shrink-0 overflow-hidden rounded">
        <Image
          src={imageUrl}
          alt={alt}
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>

      {/* Expanded image on hover */}
      {isHovered && (
        <div className="absolute left-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-stroke shadow-2xl">
          <div className="relative h-48 w-72">
            <Image
              src={imageUrl}
              alt={alt}
              fill
              className="object-cover"
              sizes="288px"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreditsClient({
  credits,
  categories,
  resumeUrl,
}: CreditsClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredCredits = useMemo(() => {
    return activeCategory === "all"
      ? credits
      : credits.filter((c) => c.category === activeCategory);
  }, [activeCategory, credits]);

  // Group credits by year (descending)
  const creditsByYear = useMemo(() => {
    const grouped: Record<number, CreditWithImageUrl[]> = {};
    filteredCredits.forEach((credit) => {
      const year = credit.year;
      if (!grouped[year]) {
        grouped[year] = [];
      }
      grouped[year].push(credit);
    });
    // Sort years descending
    const sortedYears = Object.keys(grouped)
      .map(Number)
      .sort((a, b) => b - a);
    return { grouped, sortedYears };
  }, [filteredCredits]);

  const categoryCounts = [
    { value: "all", label: "All", count: credits.length },
    ...categories.map((cat) => ({
      value: cat,
      label: cat,
      count: credits.filter((c) => c.category === cat).length,
    })),
  ];

  // Group credits by category for stats
  const creditsByCategory = categories.reduce(
    (acc, category) => {
      acc[category] = credits.filter((c) => c.category === category);
      return acc;
    },
    {} as Record<string, SanityCredit[]>,
  );

  // Print view handler
  const handlePrintView = () => {
    window.print();
  };

  return (
    <>
      {/* Category Filters - Moved to top */}
      <div className="mb-8">
        <div
          className="flex flex-wrap gap-2 sm:gap-3"
          role="tablist"
          aria-label="Filter credits by category"
        >
          {categoryCounts.map((category) => (
            <button
              key={category.value}
              role="tab"
              aria-selected={activeCategory === category.value}
              aria-controls="credits-content"
              onClick={() => setActiveCategory(category.value)}
              className={`group relative inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 sm:px-5 ${
                activeCategory === category.value
                  ? "border-gold-500/50 bg-gold-500/10 text-gold-400"
                  : "border-stroke-subtle bg-surface-secondary/30 text-content-secondary hover:border-stroke hover:bg-surface-tertiary hover:text-content-secondary"
              }`}
            >
              {category.label}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  activeCategory === category.value
                    ? "bg-gold-500/20 text-gold-400"
                    : "bg-surface-secondary/30 text-content-muted"
                }`}
              >
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Download CV Button */}
        {resumeUrl && (
          <a
            href={resumeUrl}
            download
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gold-500 px-6 py-3 text-sm font-medium text-black transition-all hover:bg-gold-400 sm:justify-start print:hidden"
          >
            <svg
              className="h-5 w-5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
              />
            </svg>
            <span>Download CV</span>
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
              />
            </svg>
            <span
              className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0"
              aria-hidden="true"
            />
          </a>
        )}

        {/* Print View Button */}
        <button
          onClick={handlePrintView}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-stroke-subtle bg-surface-secondary/30 px-6 py-3 text-sm font-medium text-content-secondary transition-all hover:border-stroke hover:bg-surface-tertiary hover:text-content-secondary print:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z"
            />
          </svg>
          <span>Print View</span>
        </button>
      </div>

      {/* Credits Content */}
      <div id="credits-content" role="tabpanel" aria-live="polite">
        {filteredCredits.length > 0 ? (
          <>
            {/* Desktop Table View - Grouped by Year */}
            <div className="hidden overflow-hidden rounded-xl border border-stroke-subtle sm:block print:block print:border-black print:rounded-none">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm print:text-black print:text-xs">
                  <thead className="border-b border-stroke-subtle bg-surface-secondary/50 print:bg-white print:border-black">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-4 font-medium text-content-secondary print:text-black print:font-bold"
                      >
                        Year
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-4 font-medium text-content-secondary print:text-black print:font-bold"
                      >
                        Role
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-4 font-medium text-content-secondary print:text-black print:font-bold"
                      >
                        Production / Company
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-4 font-medium text-content-secondary print:text-black print:font-bold"
                      >
                        Director
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-4 font-medium text-content-secondary print:hidden"
                      >
                        Photo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stroke-subtle print:divide-black/20">
                    {creditsByYear.sortedYears.map((year) =>
                      creditsByYear.grouped[year].map((credit, idx) => {
                        const imageUrl = credit.imageUrl;
                        const isFirstInYear = idx === 0;

                        return (
                          <tr
                            key={credit._id}
                            className="transition-colors hover:bg-surface-secondary/30 cursor-default print:hover:bg-transparent"
                          >
                            {/* Year - Sticky header style */}
                            <td className="whitespace-nowrap px-6 py-4 align-top">
                              {isFirstInYear ? (
                                <span className="sticky top-0 font-mono text-base font-semibold text-gold-500 print:text-black">
                                  {formatYearRange(credit.year, credit.endYear)}
                                </span>
                              ) : (
                                <span className="font-mono text-sm text-content-muted print:text-gray-500">
                                  {formatYearRange(credit.year, credit.endYear)}
                                </span>
                              )}
                            </td>
                            {/* Role - Bold */}
                            <td className="px-6 py-4 font-medium text-content print:text-black">
                              {credit.role}
                            </td>
                            {/* Production / Company - Italic */}
                            <td className="px-6 py-4">
                              <div>
                                {credit.link ? (
                                  <a
                                    href={credit.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-serif italic text-content-secondary hover:text-gold-400 hover:underline print:text-black print:no-underline"
                                  >
                                    {credit.title}
                                  </a>
                                ) : (
                                  <span className="font-serif italic text-content-secondary print:text-black">
                                    {credit.title}
                                  </span>
                                )}
                                <span className="mx-2 text-content-muted print:text-gray-400">
                                  /
                                </span>
                                <span className="text-content-muted print:text-gray-600">
                                  {credit.organization}
                                </span>
                              </div>
                            </td>
                            {/* Director */}
                            <td className="px-6 py-4 text-content-muted print:text-gray-600">
                              {credit.director || "—"}
                            </td>
                            {/* Photo Thumbnail */}
                            <td className="px-6 py-4 print:hidden">
                              {imageUrl ? (
                                <ProductionThumbnail
                                  imageUrl={imageUrl}
                                  alt={credit.title}
                                />
                              ) : (
                                <span className="text-content-muted">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      }),
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View - Clean bordered cards */}
            <div className="space-y-4 sm:hidden print:hidden">
              {creditsByYear.sortedYears.map((year) => (
                <div key={year}>
                  {/* Year Header - Sticky */}
                  <div className="sticky top-16 z-10 -mx-4 mb-3 bg-surface/95 px-4 py-2 backdrop-blur-sm">
                    <h3 className="font-mono text-lg font-semibold text-gold-500">
                      {year}
                    </h3>
                  </div>

                  {/* Credits for this year */}
                  <div className="space-y-3">
                    {creditsByYear.grouped[year].map((credit) => {
                      const imageUrl = credit.imageUrl;

                      return (
                        <article
                          key={credit._id}
                          className="border-l-2 border-[var(--primary)] bg-transparent pl-4"
                        >
                          {/* Image thumbnail if present */}
                          {imageUrl && (
                            <div className="mb-3 relative h-32 w-full overflow-hidden rounded-lg">
                              <Image
                                src={imageUrl}
                                alt={credit.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 100vw, 50vw"
                              />
                            </div>
                          )}

                          {/* Role - Bold */}
                          <p className="font-medium text-content">
                            {credit.role}
                          </p>

                          {/* Production - Italic */}
                          <p className="mt-1">
                            {credit.link ? (
                              <a
                                href={credit.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-serif italic text-content-secondary hover:text-gold-400"
                              >
                                {credit.title}
                              </a>
                            ) : (
                              <span className="font-serif italic text-content-secondary">
                                {credit.title}
                              </span>
                            )}
                          </p>

                          {/* Organization */}
                          <p className="text-sm text-content-muted">
                            {credit.organization}
                          </p>

                          {/* Director */}
                          {credit.director && (
                            <p className="mt-1 text-xs text-content-muted">
                              Dir: {credit.director}
                            </p>
                          )}

                          {/* Category Badge */}
                          <div className="mt-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${getCategoryColor(credit.category)}`}
                            >
                              {getCategoryIcon(credit.category)}
                              {credit.category}
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Empty State - ResumeCard */
          <div className="py-12">
            <div className="mx-auto max-w-xl">
              <ResumeCard
                resumeUrl={resumeUrl}
                title="View Full Resume"
                description="No credits found in this category. Download my complete resume for a full list of professional credits."
              />
            </div>
          </div>
        )}
      </div>

      {/* Stats Summary */}
      {credits.length > 0 && (
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 print:hidden">
          {categories.slice(0, 4).map((category) => (
            <div
              key={category}
              className="rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-6 text-center"
            >
              <p className="font-serif text-3xl font-bold text-gold-500">
                {creditsByCategory[category]?.length || 0}
              </p>
              <p className="mt-1 text-sm text-content-muted">{category}</p>
            </div>
          ))}
        </div>
      )}

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:block {
            display: block !important;
          }
          .print\\:text-black {
            color: black !important;
          }
          .print\\:bg-white {
            background: white !important;
          }
          .print\\:border-black {
            border-color: black !important;
          }
        }
      `}</style>
    </>
  );
}
