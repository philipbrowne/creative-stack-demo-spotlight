"use client";

import { memo } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { imageUrl, getBlurDataUrl } from "@/lib/image";
import { ServiceIcon } from "@/lib/icons";
import type { SanityService, SanityServicePricing } from "@/sanity/lib/queries";

export interface ServiceCardProps {
  service: SanityService;
}

/**
 * Format pricing for display
 * Supports hourly, session, package, and contact types
 */
export function formatPricing(pricing?: SanityServicePricing): string | null {
  if (!pricing) return null;

  if (pricing.type === "contact") {
    return "Contact for pricing";
  }

  if (!pricing.amount) return null;

  const currency = pricing.currency || "USD";
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  const formattedAmount = formatter.format(pricing.amount);

  switch (pricing.type) {
    case "hourly":
      return `${formattedAmount}/hour`;
    case "session":
      return `${formattedAmount}/session`;
    case "package":
      return pricing.unit
        ? `${formattedAmount}/${pricing.unit}`
        : formattedAmount;
    default:
      return formattedAmount;
  }
}

/**
 * Format price range for display (min - max)
 */
export function formatPriceRange(
  minPrice?: number,
  maxPrice?: number,
  currency: string = "USD",
): string | null {
  if (!minPrice && !maxPrice) return null;

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  if (minPrice && maxPrice && minPrice !== maxPrice) {
    return `${formatter.format(minPrice)} – ${formatter.format(maxPrice)}`;
  }

  if (minPrice) {
    return `From ${formatter.format(minPrice)}`;
  }

  if (maxPrice) {
    return `Up to ${formatter.format(maxPrice)}`;
  }

  return null;
}

/**
 * Reusable Service Card component
 * Features: gradient background, hover lift, gold divider, Popular ribbon
 */
export const ServiceCard = memo(function ServiceCard({
  service,
}: ServiceCardProps) {
  const hasBookingUrl = Boolean(service.bookingUrl);
  const contactEmail = service.contactOverride || siteConfig.links.email;
  const pricingText = formatPricing(service.pricing);
  const isFeatured = service.featured;

  return (
    <article
      className={`group relative flex flex-col rounded-theme-lg border bg-gradient-to-b from-white/5 to-transparent p-8 shadow-elevation-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-elevation-3 ${
        isFeatured
          ? "border-[var(--primary)]/40 ring-1 ring-[var(--primary)]/20 hover:border-[var(--primary)]/60 hover:ring-[var(--primary)]/30"
          : "border-stroke-subtle hover:border-[var(--border-hover)]"
      }`}
    >
      {/* Popular Ribbon */}
      {isFeatured && (
        <div className="absolute -right-2 -top-2 z-10 overflow-hidden">
          <div className="relative">
            <div className="bg-[var(--primary)] px-4 py-1 text-xs font-bold uppercase tracking-wider text-black shadow-lg">
              Popular
            </div>
            <div className="absolute -bottom-1 right-0 border-4 border-transparent border-l-[var(--primary-hover)] border-t-[var(--primary-hover)]" />
          </div>
        </div>
      )}

      {/* Service Image */}
      {service.image && imageUrl(service.image, { preset: "serviceCard" }) && (
        <div className="relative mb-6 aspect-video overflow-hidden rounded-theme-lg">
          <Image
            src={imageUrl(service.image, { preset: "serviceCard" })!}
            alt={`Image for ${service.title} service`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            placeholder={getBlurDataUrl(service.image) ? "blur" : "empty"}
            blurDataURL={getBlurDataUrl(service.image)}
          />
        </div>
      )}

      {/* Icon - Centered */}
      <div className="mb-6 flex justify-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-theme-lg border border-stroke-subtle text-content-secondary transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--primary)]/50 group-hover:bg-[var(--primary)]/10 group-hover:text-[var(--primary)]">
          <ServiceIcon name={service.icon} className="h-8 w-8" />
        </div>
      </div>

      {/* Title - Centered */}
      <h2 className="mb-4 text-center font-serif text-2xl text-content">
        {service.title}
      </h2>

      {/* Gold Divider */}
      <hr className="mx-auto mb-6 w-12 border-[var(--primary)]" />

      {/* Description - Centered */}
      <p className="mb-6 text-center leading-relaxed text-content-secondary">
        {service.shortDescription}
      </p>

      {/* Pricing - Centered */}
      {pricingText && (
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/10 px-4 py-2">
            <span className="text-sm font-medium text-[var(--primary)]">
              {pricingText}
            </span>
          </div>
        </div>
      )}

      {/* Features - Gold Checkmarks */}
      {service.features && service.features.length > 0 && (
        <ul className="mb-6 space-y-3">
          {service.features.map((feature: string) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-sm text-content-secondary"
            >
              <svg
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--primary)]"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* CTA Button - Outline Style */}
      <div className="mt-auto pt-4">
        {hasBookingUrl ? (
          <a
            href={service.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--primary)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-black"
          >
            Book Now
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        ) : (
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Inquiry about ${service.title}`)}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-stroke bg-transparent px-5 py-2.5 text-sm font-medium text-content-secondary transition-all duration-300 hover:border-[var(--primary)]/50 hover:text-content"
          >
            Contact for Info
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>
          </a>
        )}
      </div>
    </article>
  );
});

ServiceCard.displayName = "ServiceCard";

export default ServiceCard;
