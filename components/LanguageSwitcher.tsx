"use client";

import { useState, useRef, useEffect } from "react";

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag?: string;
}

interface LanguageSwitcherProps {
  languages: Language[];
  currentLanguage: string;
  onLanguageChange: (languageCode: string) => void;
  variant?: "dropdown" | "inline" | "flags";
  showNativeName?: boolean;
  className?: string;
}

/**
 * Language Switcher Component
 * Supports dropdown, inline buttons, or flag-based switching
 */
export function LanguageSwitcher({
  languages,
  currentLanguage,
  onLanguageChange,
  variant = "dropdown",
  showNativeName = false,
  className = "",
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang =
    languages.find((l) => l.code === currentLanguage) || languages[0];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Dropdown variant
  if (variant === "dropdown") {
    return (
      <div ref={dropdownRef} className={`relative ${className}`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 rounded-lg border border-stroke-subtle bg-surface-secondary/50 px-3 py-2 text-sm font-medium text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:bg-surface-secondary hover:text-content"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label="Select language"
        >
          {/* Globe Icon */}
          <svg
            className="h-4 w-4 text-content-secondary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
            />
          </svg>

          {currentLang.flag && (
            <span className="text-base">{currentLang.flag}</span>
          )}
          <span className="hidden sm:inline">
            {showNativeName ? currentLang.nativeName : currentLang.name}
          </span>
          <span className="sm:hidden">{currentLang.code.toUpperCase()}</span>

          {/* Chevron */}
          <svg
            className={`h-4 w-4 text-content-secondary transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div
            className="absolute right-0 z-50 mt-2 min-w-[160px] overflow-hidden rounded-lg border border-stroke-subtle bg-surface-secondary shadow-xl"
            role="listbox"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onLanguageChange(lang.code);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                  lang.code === currentLanguage
                    ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                    : "text-content-secondary hover:bg-surface-tertiary hover:text-content"
                }`}
                role="option"
                aria-selected={lang.code === currentLanguage}
              >
                {lang.flag && <span className="text-base">{lang.flag}</span>}
                <span className="flex-1">
                  {showNativeName ? lang.nativeName : lang.name}
                </span>
                {lang.code === currentLanguage && (
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Inline variant (horizontal buttons)
  if (variant === "inline") {
    return (
      <div
        className={`inline-flex rounded-lg border border-stroke-subtle bg-surface-secondary/50 p-1 ${className}`}
        role="radiogroup"
        aria-label="Select language"
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onLanguageChange(lang.code)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
              lang.code === currentLanguage
                ? "bg-[var(--primary)] text-surface"
                : "text-content-secondary hover:text-content"
            }`}
            role="radio"
            aria-checked={lang.code === currentLanguage}
          >
            {lang.flag && <span className="mr-1.5">{lang.flag}</span>}
            {lang.code.toUpperCase()}
          </button>
        ))}
      </div>
    );
  }

  // Flags variant (just flags)
  return (
    <div
      className={`inline-flex gap-2 ${className}`}
      role="radiogroup"
      aria-label="Select language"
    >
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onLanguageChange(lang.code)}
          className={`rounded-lg p-2 text-2xl transition-all ${
            lang.code === currentLanguage
              ? "bg-[var(--primary)]/20 ring-2 ring-[var(--primary)]"
              : "opacity-60 hover:opacity-100"
          }`}
          role="radio"
          aria-checked={lang.code === currentLanguage}
          aria-label={lang.name}
          title={lang.name}
        >
          {lang.flag || lang.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
