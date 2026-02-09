"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

export interface PressQuote {
  id: string;
  quote: string;
  source: string;
  publication?: string;
  date?: string;
  logo?: string;
  url?: string;
}

interface PressCarouselProps {
  quotes: PressQuote[];
  autoPlay?: boolean;
  interval?: number;
  showControls?: boolean;
  showIndicators?: boolean;
  className?: string;
}

/**
 * Press Quote Carousel Component
 * Displays rotating press quotes with smooth transitions
 */
export function PressCarousel({
  quotes,
  autoPlay = true,
  interval = 6000,
  showControls = true,
  showIndicators = true,
  className = "",
}: PressCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % quotes.length);
  }, [quotes.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  }, [quotes.length]);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isPaused || quotes.length <= 1) return;

    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, interval, nextSlide, quotes.length]);

  if (!quotes || quotes.length === 0) {
    return null;
  }

  const currentQuote = quotes[activeIndex];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Press quotes carousel"
      aria-roledescription="carousel"
    >
      {/* Quote Display */}
      <div className="relative min-h-[200px] px-4 py-8 sm:px-8 md:min-h-[240px] md:px-16">
        {/* Large Quote Mark */}
        <div className="pointer-events-none absolute left-4 top-4 font-serif text-6xl text-[var(--primary)]/20 sm:left-8 sm:text-8xl md:left-12">
          &ldquo;
        </div>

        {/* Quote Content */}
        <div
          key={currentQuote.id}
          className="animate-fade-in relative z-10"
          role="group"
          aria-roledescription="slide"
          aria-label={`Quote ${activeIndex + 1} of ${quotes.length}`}
        >
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-xl leading-relaxed text-content md:text-2xl lg:text-3xl">
              {currentQuote.quote}
            </p>

            <footer className="mt-6 flex flex-col items-center gap-3">
              {/* Publication Logo */}
              {currentQuote.logo && (
                <div className="relative h-8 w-24 opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0">
                  <Image
                    src={currentQuote.logo}
                    alt={currentQuote.publication || currentQuote.source}
                    fill
                    className="object-contain"
                  />
                </div>
              )}

              {/* Source & Publication */}
              <cite className="not-italic">
                {currentQuote.url ? (
                  <a
                    href={currentQuote.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-content-secondary transition-colors hover:text-[var(--primary)]"
                  >
                    <span className="font-medium text-content-secondary">
                      {currentQuote.source}
                    </span>
                    {currentQuote.publication && (
                      <span className="text-content-muted">
                        {" "}
                        — {currentQuote.publication}
                      </span>
                    )}
                    {currentQuote.date && (
                      <span className="text-content-muted">
                        {" "}
                        ({currentQuote.date})
                      </span>
                    )}
                  </a>
                ) : (
                  <span className="text-sm text-content-secondary">
                    <span className="font-medium text-content-secondary">
                      {currentQuote.source}
                    </span>
                    {currentQuote.publication && (
                      <span className="text-content-muted">
                        {" "}
                        — {currentQuote.publication}
                      </span>
                    )}
                    {currentQuote.date && (
                      <span className="text-content-muted">
                        {" "}
                        ({currentQuote.date})
                      </span>
                    )}
                  </span>
                )}
              </cite>
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Navigation Controls */}
      {showControls && quotes.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-stroke-subtle bg-surface-secondary/80 text-content-secondary backdrop-blur-sm transition-all hover:border-[var(--primary)]/50 hover:text-[var(--primary)] sm:left-4"
            aria-label="Previous quote"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-stroke-subtle bg-surface-secondary/80 text-content-secondary backdrop-blur-sm transition-all hover:border-[var(--primary)]/50 hover:text-[var(--primary)] sm:right-4"
            aria-label="Next quote"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </>
      )}

      {/* Indicators */}
      {showIndicators && quotes.length > 1 && (
        <div
          className="flex justify-center gap-2 pb-4"
          role="tablist"
          aria-label="Carousel navigation"
        >
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to quote ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-8 bg-[var(--primary)]"
                  : "w-2 bg-content-muted hover:bg-content-secondary"
              }`}
            />
          ))}
        </div>
      )}

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default PressCarousel;
