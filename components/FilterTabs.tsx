"use client";

import { memo, useCallback } from "react";
import { m } from "framer-motion";

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterTabsProps {
  options: FilterOption[];
  activeFilters: Set<string>;
  onFilterChange: (filterId: string) => void;
  onReset?: () => void;
  showReset?: boolean;
  variant?: "pills" | "underline";
  size?: "sm" | "md";
  className?: string;
}

/**
 * FilterTabs Component
 * Pill-style filter toggles for filtering content
 * Matches the "Solo / Chamber / Orchestral" style from web-portfolio
 */
const FilterTabs = memo(function FilterTabs({
  options,
  activeFilters,
  onFilterChange,
  onReset,
  showReset = true,
  variant = "pills",
  size = "md",
  className = "",
}: FilterTabsProps) {
  const handleFilterClick = useCallback(
    (filterId: string) => {
      onFilterChange(filterId);
    },
    [onFilterChange],
  );

  const handleReset = useCallback(() => {
    onReset?.();
  }, [onReset]);
  const sizeClasses = {
    sm: "min-h-[32px] px-3 py-1 text-xs",
    md: "min-h-[48px] px-5 py-3 text-sm",
  };

  const showResetButton =
    showReset && !activeFilters.has("all") && activeFilters.size > 0;

  if (variant === "underline") {
    return (
      <div className={`flex gap-1 ${className}`} role="tablist">
        {options.map((option) => {
          const isActive = activeFilters.has(option.id);
          return (
            <button
              key={option.id}
              onClick={() => handleFilterClick(option.id)}
              role="tab"
              aria-selected={isActive}
              className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "text-[var(--primary)]"
                  : "text-content-secondary hover:text-content"
              }`}
            >
              {option.label}
              {option.count !== undefined && (
                <span className="ml-1.5 text-content-muted">
                  ({option.count})
                </span>
              )}
              {isActive && (
                <m.div
                  layoutId="filter-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className}`}
      role="tablist"
      aria-label="Filter options"
    >
      {options.map((option) => {
        const isActive = activeFilters.has(option.id);
        return (
          <button
            key={option.id}
            onClick={() => handleFilterClick(option.id)}
            role="tab"
            aria-selected={isActive}
            className={`relative whitespace-nowrap rounded-full font-medium transition-all duration-200 ${sizeClasses[size]} ${
              isActive
                ? "bg-[var(--primary)] text-surface"
                : "border border-stroke-subtle bg-transparent text-content-secondary hover:border-stroke hover:text-content"
            }`}
          >
            {option.label}
            {option.count !== undefined && (
              <span
                className={
                  isActive ? "ml-1 opacity-70" : "ml-1 text-content-muted"
                }
              >
                ({option.count})
              </span>
            )}
          </button>
        );
      })}

      {showResetButton && onReset && (
        <button
          onClick={handleReset}
          className={`whitespace-nowrap rounded-full border border-stroke-subtle bg-surface-secondary font-medium text-content-secondary transition-colors hover:bg-surface-tertiary hover:text-content ${sizeClasses[size]}`}
        >
          Reset
        </button>
      )}
    </div>
  );
});

FilterTabs.displayName = "FilterTabs";

export default FilterTabs;

/**
 * Vertical Filter Tabs for sidebar layout
 */
export const VerticalFilterTabs = memo(function VerticalFilterTabs({
  options,
  activeFilters,
  onFilterChange,
  className = "",
}: Omit<FilterTabsProps, "variant" | "showReset" | "onReset">) {
  return (
    <div className={`flex flex-col gap-1 ${className}`} role="tablist">
      {options.map((option) => {
        const isActive = activeFilters.has(option.id);
        return (
          <button
            key={option.id}
            onClick={() => onFilterChange(option.id)}
            role="tab"
            aria-selected={isActive}
            className={`relative flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                : "text-content-secondary hover:bg-surface-secondary hover:text-content"
            }`}
          >
            <span>{option.label}</span>
            {option.count !== undefined && (
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-[var(--primary)]/20 text-[var(--primary)]"
                    : "bg-surface-secondary text-content-muted"
                }`}
              >
                {option.count}
              </span>
            )}
            {isActive && (
              <m.div
                layoutId="filter-indicator"
                className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[var(--primary)]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
});

VerticalFilterTabs.displayName = "VerticalFilterTabs";
