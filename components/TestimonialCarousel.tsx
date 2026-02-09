"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export interface Testimonial {
  /** Unique identifier */
  id: string;
  /** Quote text */
  quote: string;
  /** Author name */
  author: string;
  /** Author role/title */
  role?: string;
  /** Author company/organization */
  company?: string;
  /** Author avatar URL */
  avatar?: string;
  /** Star rating (1-5) */
  rating?: number;
}

export interface TestimonialCarouselProps {
  /** Array of testimonials */
  testimonials: Testimonial[];
  /** Auto-rotate interval in ms (0 to disable) */
  autoRotateInterval?: number;
  /** Section title */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Additional CSS classes */
  className?: string;
  /** Display variant */
  variant?: "carousel" | "grid" | "featured";
}

/**
 * TestimonialCarousel - Display client testimonials
 * Supports carousel, grid, and featured layouts
 * Uses web-portfolio typography patterns
 */
export default function TestimonialCarousel({
  testimonials,
  autoRotateInterval = 5000,
  title = "What People Say",
  subtitle = "Testimonials",
  className = "",
  variant = "carousel",
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  }, [testimonials.length]);

  // Auto-rotate
  useEffect(() => {
    if (autoRotateInterval <= 0 || variant !== "carousel") return;

    const interval = setInterval(goToNext, autoRotateInterval);
    return () => clearInterval(interval);
  }, [autoRotateInterval, goToNext, variant]);

  // Grid layout
  if (variant === "grid") {
    return (
      <div className={className}>
        <Header title={title} subtitle={subtitle} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    );
  }

  // Featured layout (single large testimonial)
  if (variant === "featured") {
    const featured = testimonials[0];
    if (!featured) return null;

    return (
      <div className={className}>
        <Header title={title} subtitle={subtitle} />
        <div className="mx-auto max-w-3xl">
          <TestimonialFeatured testimonial={featured} />
        </div>
      </div>
    );
  }

  // Carousel layout (default)
  const current = testimonials[currentIndex];
  if (!current) return null;

  return (
    <div className={className}>
      <Header title={title} subtitle={subtitle} />

      <div className="relative mx-auto max-w-3xl">
        {/* Carousel content */}
        <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-stroke-subtle bg-surface-secondary/50 p-8 md:p-12">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <m.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {/* Quote icon */}
              <Quote className="mb-4 h-8 w-8 text-[var(--primary)] opacity-50" />

              {/* Quote text */}
              <blockquote className="mb-6 font-serif text-lg italic leading-relaxed text-content md:text-xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Author info */}
              <div className="flex items-center gap-4">
                {current.avatar && (
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border border-stroke">
                    <Image
                      src={current.avatar}
                      alt={`Photo of ${current.author}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <p className="font-serif text-sm italic text-content-muted">
                  — {current.author}
                  {current.role && `, ${current.role}`}
                  {current.company && ` at ${current.company}`}
                </p>
              </div>
            </m.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        {testimonials.length > 1 && (
          <>
            {/* Arrows */}
            <button
              onClick={goToPrev}
              className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-stroke-subtle bg-surface-secondary p-2 text-content-secondary transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rounded-full border border-stroke-subtle bg-surface-secondary p-2 text-content-secondary transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  className={`h-2 w-2 rounded-full transition-all ${
                    i === currentIndex
                      ? "w-6 bg-[var(--primary)]"
                      : "bg-surface-tertiary hover:bg-content-muted"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-12 text-center">
      {subtitle && (
        <p className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--primary)]">
          {subtitle}
        </p>
      )}
      {title && (
        <h2 className="font-serif text-3xl font-bold text-content md:text-4xl">
          {title}
        </h2>
      )}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex flex-col rounded-xl border border-stroke-subtle bg-surface-secondary/50 p-6"
    >
      <Quote className="mb-3 h-6 w-6 text-[var(--primary)] opacity-50" />
      <blockquote className="mb-4 flex-1 text-sm leading-relaxed text-content-secondary">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3 border-t border-stroke-subtle pt-4">
        {testimonial.avatar && (
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-stroke">
            <Image
              src={testimonial.avatar}
              alt={`Photo of ${testimonial.author}`}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-content">
            {testimonial.author}
          </p>
          {testimonial.role && (
            <p className="text-xs text-content-muted">{testimonial.role}</p>
          )}
        </div>
      </div>
    </m.div>
  );
}

function TestimonialFeatured({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="relative rounded-2xl border border-[var(--primary)]/30 bg-gradient-to-b from-[rgba(var(--primary-rgb),0.05)] to-transparent p-8 text-center md:p-12">
      <Quote className="mx-auto mb-6 h-12 w-12 text-[var(--primary)] opacity-50" />
      <blockquote className="mb-8 font-serif text-xl italic leading-relaxed text-content md:text-2xl lg:text-3xl">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <div className="flex flex-col items-center gap-3">
        {testimonial.avatar && (
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[var(--primary)]">
            <Image
              src={testimonial.avatar}
              alt={`Photo of ${testimonial.author}`}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div>
          <p className="font-semibold text-content">{testimonial.author}</p>
          {(testimonial.role || testimonial.company) && (
            <p className="text-sm text-content-muted">
              {testimonial.role}
              {testimonial.role && testimonial.company && " at "}
              {testimonial.company}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
