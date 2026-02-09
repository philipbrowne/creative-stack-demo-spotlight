"use client";

import { useState, useMemo } from "react";
import type { SanityCredit } from "@/sanity/lib/queries";

interface ResumeGridProps {
  credits: SanityCredit[];
  showFilters?: boolean;
  initialCategory?: string;
}

// Actor-focused category order
const CATEGORY_ORDER = [
  "film",
  "television",
  "broadway",
  "off-broadway",
  "theater",
  "musical-theater",
  "web-series",
  "voice-over",
  "commercial",
  "opera",
  "other",
];

// Category display names
const CATEGORY_LABELS: Record<string, string> = {
  film: "Film",
  television: "Television",
  broadway: "Broadway",
  "off-broadway": "Off-Broadway",
  theater: "Theater",
  "musical-theater": "Musical Theater",
  "web-series": "Web Series",
  "voice-over": "Voice Over",
  commercial: "Commercial",
  opera: "Opera",
  other: "Other",
};

function formatYearRange(year: number, endYear?: number): string {
  if (endYear && endYear !== year) {
    return `${year}–${endYear}`;
  }
  return String(year);
}

/**
 * ResumeGrid Component
 *
 * Clean tabular format specifically designed for actor resumes:
 * - Industry-standard layout: Role | Production | Director
 * - Grouped by category (Film, TV, Theater, etc.)
 * - Zebra striping for readability
 * - Mobile: horizontal scroll with sticky first column
 *
 * This component is the core differentiator for the Spotlight template,
 * as actor resume format is highly standardized in the industry.
 */
export function ResumeGrid({
  credits,
  showFilters = true,
  initialCategory = "all",
}: ResumeGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  // Get unique categories from credits, sorted by industry order
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(credits.map((c) => c.category))];
    return uniqueCategories.filter(Boolean).sort((a, b) => {
      const aIndex = CATEGORY_ORDER.indexOf(a.toLowerCase());
      const bIndex = CATEGORY_ORDER.indexOf(b.toLowerCase());
      // Put unknown categories at the end
      if (aIndex === -1 && bIndex === -1) return a.localeCompare(b);
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
  }, [credits]);

  // Group credits by category
  const groupedCredits = useMemo(() => {
    const groups: Record<string, SanityCredit[]> = {};
    categories.forEach((cat) => {
      groups[cat] = credits
        .filter((c) => c.category === cat)
        .sort((a, b) => {
          // Sort by year descending, then by sortOrder
          if (b.year !== a.year) return b.year - a.year;
          return (a.sortOrder || 100) - (b.sortOrder || 100);
        });
    });
    return groups;
  }, [credits, categories]);

  // Filter categories based on active selection
  const displayCategories = useMemo(() => {
    if (activeCategory === "all") return categories;
    return categories.filter((cat) => cat === activeCategory);
  }, [categories, activeCategory]);

  // Category counts for filter buttons
  const categoryCounts = useMemo(() => {
    return [
      { value: "all", label: "All", count: credits.length },
      ...categories.map((cat) => ({
        value: cat,
        label: CATEGORY_LABELS[cat.toLowerCase()] || cat,
        count: credits.filter((c) => c.category === cat).length,
      })),
    ];
  }, [credits, categories]);

  if (credits.length === 0) {
    return (
      <div className="rounded-lg border border-stroke-subtle bg-surface-secondary/30 p-12 text-center">
        <p className="text-content-muted">No credits available</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Category Filters */}
      {showFilters && categories.length > 1 && (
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
                className={`inline-flex min-h-[44px] items-center gap-2 border-2 px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === category.value
                    ? "border-[var(--primary)] bg-[var(--primary)] text-black"
                    : "border-stroke bg-transparent text-content-secondary hover:border-content hover:text-content"
                }`}
              >
                {category.label}
                <span
                  className={`text-xs ${
                    activeCategory === category.value
                      ? "text-black/70"
                      : "text-content-muted"
                  }`}
                >
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Resume Tables by Category */}
      {displayCategories.map((category) => {
        const categoryCredits = groupedCredits[category];
        if (!categoryCredits || categoryCredits.length === 0) return null;

        const categoryLabel =
          CATEGORY_LABELS[category.toLowerCase()] || category;

        return (
          <section key={category} className="space-y-4">
            {/* Category Header */}
            <h2 className="border-b-2 border-[var(--primary)] pb-2 text-lg font-bold uppercase tracking-widest text-[var(--primary)]">
              {categoryLabel}
            </h2>

            {/* Resume Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse">
                <thead>
                  <tr className="border-b border-stroke-subtle">
                    <th className="py-3 pr-6 text-left text-xs font-bold uppercase tracking-wider text-content-muted">
                      Role
                    </th>
                    <th className="py-3 pr-6 text-left text-xs font-bold uppercase tracking-wider text-content-muted">
                      Production
                    </th>
                    <th className="py-3 pr-6 text-left text-xs font-bold uppercase tracking-wider text-content-muted">
                      {category.toLowerCase().includes("theater") ||
                      category.toLowerCase().includes("broadway") ||
                      category.toLowerCase() === "opera"
                        ? "Director / Theater"
                        : "Director / Network"}
                    </th>
                    <th className="py-3 text-right text-xs font-bold uppercase tracking-wider text-content-muted">
                      Year
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {categoryCredits.map((credit, index) => (
                    <tr
                      key={credit._id}
                      className={`border-b border-stroke-subtle/50 transition-colors hover:bg-surface-secondary/30 ${
                        index % 2 === 0
                          ? "bg-transparent"
                          : "bg-surface-secondary/10"
                      }`}
                    >
                      {/* Role */}
                      <td className="py-4 pr-6">
                        <span className="font-semibold text-content">
                          {credit.role}
                        </span>
                      </td>

                      {/* Production */}
                      <td className="py-4 pr-6">
                        {credit.link ? (
                          <a
                            href={credit.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-content-secondary underline decoration-stroke-subtle underline-offset-2 transition-colors hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                          >
                            {credit.title}
                          </a>
                        ) : (
                          <span className="text-content-secondary">
                            {credit.title}
                          </span>
                        )}
                      </td>

                      {/* Director / Organization */}
                      <td className="py-4 pr-6">
                        <span className="text-content-muted">
                          {credit.director
                            ? `${credit.director}${credit.organization ? ` / ${credit.organization}` : ""}`
                            : credit.organization}
                        </span>
                      </td>

                      {/* Year */}
                      <td className="py-4 text-right">
                        <span className="font-mono text-sm text-content-muted">
                          {formatYearRange(credit.year, credit.endYear)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      {/* Empty State for filtered results */}
      {displayCategories.length === 0 && (
        <div className="rounded-lg border border-stroke-subtle bg-surface-secondary/30 p-12 text-center">
          <p className="text-content-muted">
            No credits found in this category.
          </p>
        </div>
      )}
    </div>
  );
}

export default ResumeGrid;
