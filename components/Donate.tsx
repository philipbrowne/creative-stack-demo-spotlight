"use client";

import { useState } from "react";

export interface DonateProps {
  /** Primary donation URL (PayPal, Stripe, etc.) */
  donateUrl: string;
  /** Optional preset amounts */
  presetAmounts?: number[];
  /** Currency code */
  currency?: string;
  /** Organization name for display */
  organizationName?: string;
  /** Donation message */
  message?: string;
  /** Button variant */
  variant?: "primary" | "outline" | "minimal";
  /** Show heart icon */
  showIcon?: boolean;
  /** Custom button text */
  buttonText?: string;
  className?: string;
}

/**
 * Donate Button Component
 * Flexible donation button with optional preset amounts
 */
export function Donate({
  donateUrl,
  presetAmounts,
  currency = "USD",
  organizationName,
  message,
  variant = "primary",
  showIcon = true,
  buttonText = "Donate",
  className = "",
}: DonateProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [showOptions, setShowOptions] = useState(false);

  const currencySymbol =
    {
      USD: "$",
      EUR: "€",
      GBP: "£",
      CAD: "C$",
      AUD: "A$",
    }[currency] || currency;

  const handleDonate = () => {
    const amount =
      selectedAmount || (customAmount ? parseFloat(customAmount) : null);
    let url = donateUrl;

    // Append amount if available (works with most donation platforms)
    if (amount) {
      const separator = donateUrl.includes("?") ? "&" : "?";
      url = `${donateUrl}${separator}amount=${amount}`;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const variantClasses = {
    primary:
      "bg-[var(--primary)] text-black hover:bg-[var(--primary-dark)] font-medium",
    outline:
      "border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-black font-medium",
    minimal:
      "text-[var(--primary)] hover:text-[var(--primary-dark)] hover:underline",
  };

  // Simple button without amount selection
  if (!presetAmounts || presetAmounts.length === 0) {
    return (
      <a
        href={donateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 transition-all ${variantClasses[variant]} ${className}`}
      >
        {showIcon && (
          <svg
            className="h-5 w-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        )}
        {buttonText}
      </a>
    );
  }

  // Button with amount selection dropdown
  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setShowOptions(!showOptions)}
        className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 transition-all ${variantClasses[variant]}`}
        aria-expanded={showOptions}
      >
        {showIcon && (
          <svg
            className="h-5 w-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        )}
        {buttonText}
        <svg
          className={`h-4 w-4 transition-transform ${showOptions ? "rotate-180" : ""}`}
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

      {/* Dropdown with amount options */}
      {showOptions && (
        <div className="absolute left-0 z-50 mt-2 w-72 overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary p-4 shadow-xl">
          {/* Message */}
          {(organizationName || message) && (
            <div className="mb-4 text-center">
              {organizationName && (
                <p className="text-sm font-medium text-content">
                  Support {organizationName}
                </p>
              )}
              {message && (
                <p className="mt-1 text-xs text-content-secondary">{message}</p>
              )}
            </div>
          )}

          {/* Preset Amounts */}
          <div className="mb-4 grid grid-cols-3 gap-2">
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                  selectedAmount === amount
                    ? "border-[var(--primary)] bg-[var(--primary)]/20 text-[var(--primary)]"
                    : "border-stroke-subtle text-content-secondary hover:border-stroke hover:bg-surface-tertiary"
                }`}
              >
                {currencySymbol}
                {amount}
              </button>
            ))}
          </div>

          {/* Custom Amount */}
          <div className="mb-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-content-secondary">
                {currencySymbol}
              </span>
              <input
                type="number"
                min="1"
                step="1"
                placeholder="Custom amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(null);
                }}
                className="w-full rounded-lg border border-stroke-subtle bg-surface-tertiary py-2 pl-8 pr-4 text-sm text-content placeholder-content-muted focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]"
              />
            </div>
          </div>

          {/* Donate Button */}
          <button
            onClick={handleDonate}
            disabled={!selectedAmount && !customAmount}
            className="w-full rounded-lg bg-[var(--primary)] px-4 py-3 text-sm font-medium text-black transition-all hover:bg-[var(--primary-dark)] disabled:opacity-50"
          >
            {selectedAmount || customAmount
              ? `Donate ${currencySymbol}${selectedAmount || customAmount}`
              : "Select an amount"}
          </button>

          {/* Secure Payment Note */}
          <p className="mt-3 flex items-center justify-center gap-1 text-xs text-content-muted">
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Secure payment
          </p>
        </div>
      )}
    </div>
  );
}

export default Donate;
