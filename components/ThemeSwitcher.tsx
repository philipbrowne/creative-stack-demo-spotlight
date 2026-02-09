"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme, themes } from "@/components/ThemeProvider";
import { type ThemeId, themeIds } from "@/config/themes";

/**
 * Theme color preview swatch - shows both background and accent colors
 */
function ThemeSwatch({
  themeId,
  size = "md",
}: {
  themeId: ThemeId;
  size?: "sm" | "md" | "lg";
}) {
  const theme = themes[themeId];
  const sizeClasses = {
    sm: "h-5 w-5",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  return (
    <span
      className={`${sizeClasses[size]} rounded-full border border-stroke flex-shrink-0 overflow-hidden flex`}
      aria-hidden="true"
    >
      <span
        className="w-1/2 h-full"
        style={{ backgroundColor: theme.colors.background }}
      />
      <span
        className="w-1/2 h-full"
        style={{ backgroundColor: theme.colors.primary }}
      />
    </span>
  );
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen]);

  const currentTheme = themes[theme];

  return (
    <div className="relative" ref={dropdownRef} data-testid="theme-switcher">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        data-testid="theme-switcher-button"
        className="flex items-center gap-2 rounded-full border border-stroke bg-surface-card px-3 py-2 text-sm font-medium text-content-secondary transition-all hover:border-stroke hover:text-content focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 focus:ring-offset-surface"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Theme: ${currentTheme.name}. Click to change.`}
      >
        <ThemeSwatch themeId={theme} size="sm" />
        <span className="hidden sm:inline">{currentTheme.name}</span>
        <svg
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full z-50 mt-2 w-72 origin-top-right animate-in rounded-xl border border-stroke bg-surface-card p-3 shadow-xl"
          role="listbox"
          aria-label="Select theme"
          data-testid="theme-switcher-dropdown"
        >
          <div className="mb-2 px-1 text-xs font-medium uppercase tracking-wider text-content-muted">
            Choose Theme
          </div>
          <div className="space-y-1">
            {themeIds.map((id) => {
              const t = themes[id];
              const isSelected = theme === id;

              return (
                <button
                  key={id}
                  onClick={() => {
                    setTheme(id);
                    setIsOpen(false);
                  }}
                  className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-all ${
                    isSelected
                      ? "bg-surface-elevated ring-1 ring-content/20"
                      : "hover:bg-surface-elevated"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <ThemeSwatch themeId={id} size="lg" />
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm font-medium ${isSelected ? "text-content" : "text-content-secondary"}`}
                    >
                      {t.name}
                    </div>
                    <div className="text-xs text-content-muted truncate">
                      {t.description}
                    </div>
                  </div>
                  {isSelected && (
                    <svg
                      className="h-4 w-4 text-[var(--primary)] flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Inline theme picker for footers - compact swatch view
 */
export function ThemeSwatches() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="flex flex-wrap justify-center gap-2"
      data-testid="theme-swatches"
    >
      {themeIds.map((id) => {
        const t = themes[id];
        const isSelected = theme === id;

        return (
          <button
            key={id}
            onClick={() => setTheme(id)}
            className={`relative transition-all ${
              isSelected ? "scale-110" : "hover:scale-105"
            }`}
            aria-label={`${t.name} theme`}
            aria-pressed={isSelected}
            title={`${t.name}: ${t.description}`}
          >
            <span
              className={`flex h-8 w-8 overflow-hidden rounded-full border-2 transition-all ${
                isSelected
                  ? "border-content shadow-lg"
                  : "border-transparent hover:border-content/30"
              }`}
            >
              <span
                className="w-1/2 h-full"
                style={{ backgroundColor: t.colors.background }}
              />
              <span
                className="w-1/2 h-full"
                style={{ backgroundColor: t.colors.primary }}
              />
            </span>
            {isSelected && (
              <span className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="h-3 w-3 text-[var(--primary)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={4}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
