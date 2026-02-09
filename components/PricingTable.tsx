"use client";

import { siteConfig } from "@/config/site";
import type { SanityService, SanityServicePricing } from "@/sanity/lib/queries";

interface PricingTableProps {
  services: SanityService[];
}

function formatPrice(
  pricing?: SanityServicePricing,
): { display: string; unit: string } | null {
  if (!pricing) return null;

  if (pricing.type === "contact") {
    return { display: "Custom", unit: "Contact for pricing" };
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
      return { display: formattedAmount, unit: "per hour" };
    case "session":
      return { display: formattedAmount, unit: "per session" };
    case "package":
      return { display: formattedAmount, unit: pricing.unit || "per package" };
    default:
      return { display: formattedAmount, unit: "" };
  }
}

export default function PricingTable({ services }: PricingTableProps) {
  // Take first 3 services for the pricing table
  const displayServices = services.slice(0, 3);

  if (displayServices.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-8">
      {displayServices.map((service, index) => {
        const priceInfo = formatPrice(service.pricing);
        const isPopular = service.popular;
        const isMiddle = index === 1;

        return (
          <div
            key={service._id}
            className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 lg:p-8 ${
              isPopular
                ? "border-[var(--primary)] bg-gradient-to-b from-[var(--primary)]/10 to-transparent shadow-[0_0_40px_-10px_var(--primary)]"
                : "border-stroke-subtle bg-surface-secondary/50 hover:border-stroke"
            } ${isMiddle && !isPopular ? "md:scale-105" : ""}`}
          >
            {/* Popular Badge */}
            {isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--primary)] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-black">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  Most Popular
                </span>
              </div>
            )}

            {/* Service Title */}
            <h3
              className={`mb-2 font-serif text-xl text-content ${isPopular ? "mt-2" : ""}`}
            >
              {service.title}
            </h3>

            {/* Short Description */}
            <p className="mb-6 text-sm text-content-secondary line-clamp-2">
              {service.shortDescription}
            </p>

            {/* Price */}
            <div className="mb-6">
              {priceInfo ? (
                <>
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`font-serif text-4xl ${isPopular ? "text-[var(--primary)]" : "text-content"}`}
                    >
                      {priceInfo.display}
                    </span>
                  </div>
                  <span className="text-sm text-content-muted">
                    {priceInfo.unit}
                  </span>
                </>
              ) : (
                <div className="flex items-baseline">
                  <span className="text-lg text-content-secondary">
                    Contact for pricing
                  </span>
                </div>
              )}
            </div>

            {/* Features */}
            {service.features && service.features.length > 0 && (
              <ul className="mb-8 flex-grow space-y-3">
                {service.features.slice(0, 5).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-content-secondary"
                  >
                    <svg
                      className={`mt-0.5 h-4 w-4 flex-shrink-0 ${isPopular ? "text-[var(--primary)]" : "text-content-muted"}`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            {/* CTA Button */}
            <div className="mt-auto">
              {service.bookingUrl ? (
                <a
                  href={service.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-300 ${
                    isPopular
                      ? "bg-[var(--primary)] text-black hover:opacity-90"
                      : "border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-black"
                  }`}
                >
                  Get Started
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
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              ) : (
                <a
                  href={`mailto:${service.contactOverride || siteConfig.links.email}?subject=${encodeURIComponent(`Inquiry about ${service.title}`)}`}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-300 ${
                    isPopular
                      ? "bg-[var(--primary)] text-black hover:opacity-90"
                      : "border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-black"
                  }`}
                >
                  Get Started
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
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
