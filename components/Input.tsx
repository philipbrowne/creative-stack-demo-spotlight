"use client";

import {
  forwardRef,
  useState,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

/**
 * Get default inputMode based on input type for mobile keyboard optimization
 */
function getDefaultInputMode(
  type?: string,
):
  | "none"
  | "text"
  | "decimal"
  | "numeric"
  | "tel"
  | "search"
  | "email"
  | "url"
  | undefined {
  switch (type) {
    case "email":
      return "email";
    case "tel":
      return "tel";
    case "url":
      return "url";
    case "number":
      return "decimal";
    case "search":
      return "search";
    default:
      return undefined;
  }
}

type InputVariant = "default" | "glass";

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  /** HTML inputmode attribute for mobile keyboard optimization */
  inputMode?:
    | "none"
    | "text"
    | "decimal"
    | "numeric"
    | "tel"
    | "search"
    | "email"
    | "url";
  /** Visual variant */
  variant?: InputVariant;
}

interface FloatingTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  variant?: InputVariant;
}

interface FloatingSelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  variant?: InputVariant;
}

/**
 * Floating Label Input Component
 * Label floats up when input is focused or has value
 * Includes mobile keyboard optimization via inputMode
 */
export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  (
    {
      label,
      error,
      className = "",
      id,
      inputMode,
      type,
      variant = "default",
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = Boolean(props.value || props.defaultValue);
    const isFloating = isFocused || hasValue;

    // Auto-detect inputMode based on type if not explicitly provided
    const resolvedInputMode = inputMode ?? getDefaultInputMode(type);

    const variantStyles: Record<InputVariant, string> = {
      default: "bg-surface-secondary/50",
      glass: "bg-surface-secondary/60 backdrop-blur-md",
    };

    return (
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={type}
          inputMode={resolvedInputMode}
          className={`peer min-h-[48px] w-full rounded-theme-md border px-4 pb-2 pt-6 text-content placeholder-transparent transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface ${variantStyles[variant]} ${
            error
              ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/50"
              : "border-stroke-subtle hover:border-stroke focus:border-[var(--primary)] focus:ring-[var(--primary)]/50"
          } ${variant === "glass" ? "hover:bg-surface-secondary/70 focus:bg-surface-secondary/80" : ""} ${className}`}
          placeholder={label}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            isFloating
              ? "top-2 text-xs text-[var(--primary)]"
              : "top-1/2 -translate-y-1/2 text-sm text-content-muted"
          } ${error ? "text-[var(--color-error)]" : ""}`}
        >
          {label}
        </label>
        {error && (
          <p
            id={`${id}-error`}
            className="mt-2 text-sm text-[var(--color-error)]"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);

FloatingInput.displayName = "FloatingInput";

/**
 * Floating Label Textarea Component
 * Includes min-height for touch target compliance
 */
export const FloatingTextarea = forwardRef<
  HTMLTextAreaElement,
  FloatingTextareaProps
>(
  (
    { label, error, className = "", id, variant = "default", ...props },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = Boolean(props.value || props.defaultValue);
    const isFloating = isFocused || hasValue;

    const variantStyles: Record<InputVariant, string> = {
      default: "bg-surface-secondary/50",
      glass: "bg-surface-secondary/60 backdrop-blur-md",
    };

    return (
      <div className="relative">
        <textarea
          ref={ref}
          id={id}
          inputMode="text"
          className={`peer min-h-[120px] w-full resize-none rounded-theme-md border px-4 pb-3 pt-6 text-content placeholder-transparent transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface ${variantStyles[variant]} ${
            error
              ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/50"
              : "border-stroke-subtle hover:border-stroke focus:border-[var(--primary)] focus:ring-[var(--primary)]/50"
          } ${variant === "glass" ? "hover:bg-surface-secondary/70 focus:bg-surface-secondary/80" : ""} ${className}`}
          placeholder={label}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            isFloating
              ? "top-2 text-xs text-[var(--primary)]"
              : "top-4 text-sm text-content-muted"
          } ${error ? "text-[var(--color-error)]" : ""}`}
        >
          {label}
        </label>
        {error && (
          <p
            id={`${id}-error`}
            className="mt-2 text-sm text-[var(--color-error)]"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);

FloatingTextarea.displayName = "FloatingTextarea";

/**
 * Floating Label Select Component
 * Includes min-height for touch target compliance
 */
export const FloatingSelect = forwardRef<
  HTMLSelectElement,
  FloatingSelectProps
>(
  (
    {
      label,
      error,
      options,
      className = "",
      id,
      variant = "default",
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = Boolean(props.value || props.defaultValue);
    const isFloating = isFocused || hasValue;

    const variantStyles: Record<InputVariant, string> = {
      default: "bg-surface-secondary/50",
      glass: "bg-surface-secondary/60 backdrop-blur-md",
    };

    return (
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={`peer min-h-[48px] w-full appearance-none rounded-theme-md border px-4 pb-2 pt-6 text-content transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface ${variantStyles[variant]} ${
            error
              ? "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/50"
              : "border-stroke-subtle hover:border-stroke focus:border-[var(--primary)] focus:ring-[var(--primary)]/50"
          } ${variant === "glass" ? "hover:bg-surface-secondary/70 focus:bg-surface-secondary/80" : ""} ${className}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        >
          <option value="" disabled>
            Select...
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            isFloating
              ? "top-2 text-xs text-[var(--primary)]"
              : "top-1/2 -translate-y-1/2 text-sm text-content-muted"
          } ${error ? "text-[var(--color-error)]" : ""}`}
        >
          {label}
        </label>
        {/* Dropdown arrow */}
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
          <svg
            className="h-4 w-4 text-content-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </div>
        {error && (
          <p
            id={`${id}-error`}
            className="mt-2 text-sm text-[var(--color-error)]"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);

FloatingSelect.displayName = "FloatingSelect";
