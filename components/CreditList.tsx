"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import type { SanityCredit } from "@/sanity/lib/queries";

interface CreditListProps {
  credits: SanityCredit[];
  urlFor: (image: SanityCredit["image"]) => string | null;
  showFilters?: boolean;
  groupByCategory?: boolean;
  initialCategory?: string;
}

function getCategoryIcon(category: string) {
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

  // Default icon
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

function getCategoryColor(category: string) {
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

  return "bg-surface-secondary text-content-secondary border-stroke-subtle";
}

function formatYearRange(year: number, endYear?: number): string {
  if (endYear && endYear !== year) {
    return `${year}–${endYear}`;
  }
  return String(year);
}

/**
 * Reusable CreditList component with filtering and grouping capabilities
 */
export function CreditList({
  credits,
  urlFor,
  showFilters = true,
  groupByCategory = false,
  initialCategory = "all",
}: CreditListProps) {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  // Get unique categories from credits
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(credits.map((c) => c.category))];
    return uniqueCategories.filter(Boolean);
  }, [credits]);

  // Filter credits based on active category
  const filteredCredits = useMemo(() => {
    if (activeCategory === "all") return credits;
    return credits.filter((c) => c.category === activeCategory);
  }, [credits, activeCategory]);

  // Group credits by category
  const groupedCredits = useMemo(() => {
    if (!groupByCategory) return null;
    return categories.reduce(
      (acc, category) => {
        acc[category] = credits.filter((c) => c.category === category);
        return acc;
      },
      {} as Record<string, SanityCredit[]>,
    );
  }, [credits, categories, groupByCategory]);

  // Category counts for filter buttons
  const categoryCounts = useMemo(() => {
    return [
      { value: "all", label: "All", count: credits.length },
      ...categories.map((cat) => ({
        value: cat,
        label: cat,
        count: credits.filter((c) => c.category === cat).length,
      })),
    ];
  }, [credits, categories]);

  const renderCreditCard = (credit: SanityCredit, index: number) => {
    const imageUrl = urlFor(credit.image);

    return (
      <article
        key={credit._id}
        className="group relative overflow-hidden rounded-xl border border-stroke-subtle bg-gradient-to-br from-surface-secondary/90 to-surface-secondary/50 transition-all duration-500 hover:border-stroke-subtle hover:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)]"
        style={{ animationDelay: `${0.05 * index}s` }}
      >
        {imageUrl && (
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src={imageUrl}
              alt={`Production image for ${credit.title}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-secondary via-surface-secondary/20 to-transparent" />
          </div>
        )}

        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${getCategoryColor(credit.category)}`}
            >
              {getCategoryIcon(credit.category)}
              {credit.category}
            </span>
            <span className="font-mono text-sm text-content-muted">
              {formatYearRange(credit.year, credit.endYear)}
            </span>
          </div>

          <h3 className="font-serif text-xl font-bold text-content transition-colors duration-300 group-hover:text-gold-400">
            {credit.link ? (
              <a
                href={credit.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {credit.title}
              </a>
            ) : (
              credit.title
            )}
          </h3>
          <p className="mt-1 text-gold-500/80">{credit.role}</p>
          <p className="mt-3 text-sm text-content-secondary">
            {credit.organization}
          </p>

          {(credit.director || credit.description) && (
            <div className="mt-4 space-y-1 border-t border-stroke-subtle pt-4 text-xs text-content-muted">
              {credit.director && (
                <p>
                  <span className="text-content-muted">Director:</span>{" "}
                  {credit.director}
                </p>
              )}
              {credit.description && (
                <p className="line-clamp-2 text-content-muted">
                  {credit.description}
                </p>
              )}
            </div>
          )}

          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold-500 to-gold-600 transition-all duration-500 group-hover:w-full" />
        </div>
      </article>
    );
  };

  return (
    <>
      {/* Category Filters */}
      {showFilters && (
        <div className="mb-10">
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
                onClick={() => setActiveCategory(category.value)}
                className={`group relative inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 sm:px-5 ${
                  activeCategory === category.value
                    ? "border-gold-500/50 bg-gold-500/10 text-gold-400"
                    : "border-stroke-subtle bg-surface-secondary/20 text-content-secondary hover:border-stroke hover:bg-surface-secondary/40 hover:text-content"
                }`}
              >
                {category.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    activeCategory === category.value
                      ? "bg-gold-500/20 text-gold-400"
                      : "bg-surface-secondary text-content-muted"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grouped View */}
      {groupByCategory && groupedCredits ? (
        <div className="space-y-12">
          {categories.map((category) => {
            const categoryCredits = groupedCredits[category];
            if (!categoryCredits || categoryCredits.length === 0) return null;

            return (
              <section key={category}>
                <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-content">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${getCategoryColor(category)}`}
                  >
                    {getCategoryIcon(category)}
                    {category}
                  </span>
                  <span className="text-sm font-normal text-content-muted">
                    ({categoryCredits.length})
                  </span>
                </h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryCredits.map((credit, index) =>
                    renderCreditCard(credit, index),
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* Flat Grid View */
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCredits.map((credit, index) =>
            renderCreditCard(credit, index),
          )}
        </div>
      )}

      {/* Empty State */}
      {filteredCredits.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-content-muted">
            No credits found in this category.
          </p>
        </div>
      )}
    </>
  );
}

export default CreditList;
