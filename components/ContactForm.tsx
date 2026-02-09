"use client";

import { useState, type FormEvent } from "react";
import { m, useAnimation } from "framer-motion";
import { shakeError } from "@/lib/animations";
import { siteConfig } from "@/config/site";

export interface ContactFormProps {
  /** Web3Forms access key for form submission */
  accessKey?: string;
  /** Form submission endpoint */
  endpoint?: string;
  /** Success callback */
  onSuccess?: (data: FormData) => void;
  /** Error callback */
  onError?: (error: Error) => void;
  /** Additional CSS classes */
  className?: string;
  /** Button text */
  buttonText?: string;
  /** Loading text */
  loadingText?: string;
  /** Success message */
  successMessage?: string;
  /** Fallback email address when form fails (defaults to siteConfig.links.email) */
  fallbackEmail?: string;
  /** Custom error message to display on submission failure */
  errorMessage?: string;
  /** Hidden referral source field for tracking (e.g., "founders", "homepage") */
  referralSource?: string;
}

export interface FormFieldProps {
  /** Field name */
  name: string;
  /** Field label */
  label: string;
  /** Field type */
  type?: "text" | "email" | "tel" | "textarea";
  /** Placeholder text */
  placeholder?: string;
  /** Required field */
  required?: boolean;
  /** Field value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Error message */
  error?: string;
  /** Number of rows for textarea */
  rows?: number;
}

/**
 * Generate a mailto link with pre-filled subject and body
 */
function generateMailtoLink(
  email: string,
  formData: { name: string; email: string; message: string },
): string {
  const subject = encodeURIComponent(`Contact from ${formData.name}`);
  const body = encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

/**
 * Contact form with shake error animation and email fallback
 * Provides validation feedback with animated error states
 * Shows email fallback option when form submission fails
 */
export default function ContactForm({
  accessKey,
  endpoint,
  onSuccess,
  onError,
  className = "",
  buttonText = "Send Message",
  loadingText = "Sending...",
  successMessage = "Thank you! Your message has been sent.",
  fallbackEmail = siteConfig.links.email,
  errorMessage = "Unable to send message. Please try emailing directly.",
  referralSource,
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const controls = useAnimation();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      // Trigger shake animation on form
      controls.start("shake");
      return;
    }

    setIsSubmitting(true);

    try {
      // Build submission data with optional referral source
      const submissionData = {
        ...formData,
        ...(referralSource && { referral_source: referralSource }),
      };

      // Use Web3Forms if accessKey is provided
      if (accessKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            ...submissionData,
          }),
        });

        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || "Failed to send message");
        }
      } else if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submissionData),
        });

        if (!response.ok) {
          throw new Error("Failed to send message");
        }
      }

      const data = new FormData();
      Object.entries(submissionData).forEach(([key, value]) => {
        data.append(key, value);
      });

      onSuccess?.(data);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitError(errorMessage);
      onError?.(error as Error);
      controls.start("shake");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
    // Clear submit error when user modifies form
    if (submitError) {
      setSubmitError(null);
    }
  };

  const dismissError = () => {
    setSubmitError(null);
  };

  if (isSuccess) {
    return (
      <m.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl border border-green-500/20 bg-green-500/10 p-8 text-center ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="mb-4 text-4xl" aria-hidden="true">
          ✓
        </div>
        <p className="text-green-400">{successMessage}</p>
      </m.div>
    );
  }

  return (
    <m.form
      onSubmit={handleSubmit}
      className={`space-y-6 ${className}`}
      variants={shakeError}
      initial="idle"
      animate={controls}
    >
      {/* Error banner with email fallback */}
      {submitError && (
        <m.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-lg border border-red-500/20 bg-red-500/10 p-4"
          role="alert"
          aria-live="assertive"
        >
          <button
            type="button"
            onClick={dismissError}
            className="absolute right-3 top-3 text-content-secondary transition-colors hover:text-content"
            aria-label="Dismiss error"
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <div className="flex items-start gap-3">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-sm text-red-400">{submitError}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={generateMailtoLink(fallbackEmail, formData)}
                  className="inline-flex items-center gap-2 rounded-full bg-surface-secondary px-4 py-2 text-sm font-medium text-content transition-colors hover:bg-surface-tertiary"
                >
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
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  Email Directly
                </a>
                <span className="text-xs text-content-muted">
                  {fallbackEmail}
                </span>
              </div>
            </div>
          </div>
        </m.div>
      )}

      <FormField
        name="name"
        label="Name"
        placeholder="Your name"
        required
        value={formData.name}
        onChange={(value) => handleChange("name", value)}
        error={errors.name}
      />

      <FormField
        name="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
        value={formData.email}
        onChange={(value) => handleChange("email", value)}
        error={errors.email}
      />

      <FormField
        name="message"
        label="Message"
        type="textarea"
        placeholder="How can I help you?"
        required
        value={formData.message}
        onChange={(value) => handleChange("message", value)}
        error={errors.message}
        rows={5}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-primary px-6 py-3 font-medium text-surface transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? loadingText : buttonText}
      </button>
    </m.form>
  );
}

/**
 * Individual form field with error animation
 */
export function FormField({
  name,
  label,
  type = "text",
  placeholder,
  required = false,
  value,
  onChange,
  error,
  rows = 4,
}: FormFieldProps) {
  const controls = useAnimation();

  // Shake field when error appears
  if (error) {
    controls.start("shake");
  }

  const inputClasses = `
    w-full rounded-lg border bg-surface-secondary px-4 py-3
    transition-colors placeholder:text-content-muted
    focus:outline-none focus:ring-2 focus:ring-primary/50
    ${error ? "border-red-500/50" : "border-stroke-subtle focus:border-primary/50"}
  `;

  return (
    <m.div variants={shakeError} initial="idle" animate={controls}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
        {required && <span className="ml-1 text-red-400">*</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className={inputClasses}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClasses}
        />
      )}

      {error && (
        <m.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-400"
          role="alert"
          aria-live="polite"
        >
          {error}
        </m.p>
      )}
    </m.div>
  );
}
