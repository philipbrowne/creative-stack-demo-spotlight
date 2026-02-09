"use client";

import { useState } from "react";

interface ShareProps {
  /** URL to share (defaults to current page) */
  url?: string;
  /** Title/text for sharing */
  title?: string;
  /** Description for platforms that support it */
  description?: string;
  /** Platforms to show */
  platforms?: Array<"twitter" | "facebook" | "linkedin" | "email" | "copy">;
  /** Visual variant */
  variant?: "buttons" | "icons" | "compact";
  /** Additional class names */
  className?: string;
}

/**
 * Share Component
 * Social sharing buttons with copy-to-clipboard
 */
export default function Share({
  url,
  title = "",
  description = "",
  platforms = ["twitter", "facebook", "linkedin", "email", "copy"],
  variant = "icons",
  className = "",
}: ShareProps) {
  const [copied, setCopied] = useState(false);

  // Use current URL if none provided (client-side only)
  const shareUrl =
    url || (typeof window !== "undefined" ? window.location.href : "");
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDesc = encodeURIComponent(description);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedDesc}%0A%0A${encodedUrl}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const platformIcons = {
    twitter: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    facebook: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    linkedin: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    email: (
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
          d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
        />
      </svg>
    ),
    copy: copied ? (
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
          d="m4.5 12.75 6 6 9-13.5"
        />
      </svg>
    ) : (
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
          d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
        />
      </svg>
    ),
  };

  const platformLabels = {
    twitter: "X",
    facebook: "Facebook",
    linkedin: "LinkedIn",
    email: "Email",
    copy: copied ? "Copied!" : "Copy Link",
  };

  const baseButtonStyles = {
    icons:
      "p-3 rounded-full border border-stroke bg-surface-secondary hover:border-[var(--primary)] hover:bg-surface-tertiary",
    buttons:
      "px-4 py-2 rounded-lg border border-stroke bg-surface-secondary hover:border-[var(--primary)] hover:bg-surface-tertiary flex items-center gap-2",
    compact: "p-2 rounded-lg hover:bg-surface-tertiary",
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {variant !== "icons" && (
        <span className="mr-2 text-sm text-content-muted">Share:</span>
      )}

      {platforms.map((platform) => {
        const isExternal = platform !== "copy";
        const commonProps = {
          className: `text-content-secondary transition-all duration-200 hover:text-[var(--primary)] ${baseButtonStyles[variant]}`,
          title: platformLabels[platform],
        };

        if (platform === "copy") {
          return (
            <button
              key={platform}
              onClick={handleCopy}
              {...commonProps}
              aria-label={platformLabels[platform]}
            >
              {platformIcons[platform]}
              {variant === "buttons" && (
                <span className="text-sm">{platformLabels[platform]}</span>
              )}
            </button>
          );
        }

        return (
          <a
            key={platform}
            href={shareLinks[platform]}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            {...commonProps}
            aria-label={`Share on ${platformLabels[platform]}`}
          >
            {platformIcons[platform]}
            {variant === "buttons" && (
              <span className="text-sm">{platformLabels[platform]}</span>
            )}
          </a>
        );
      })}
    </div>
  );
}
