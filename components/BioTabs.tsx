"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";

interface BioVersion {
  id: string;
  label: string;
  wordCount?: number;
  content: string;
}

interface BioTabsProps {
  /** Array of bio versions (short, medium, long) */
  bios: BioVersion[];
  /** Show word count in tabs */
  showWordCount?: boolean;
  /** Show copy button */
  showCopyButton?: boolean;
  /** Additional class names */
  className?: string;
}

/**
 * BioTabs Component
 * Tabbed interface for different bio lengths (short/medium/long)
 */
export default function BioTabs({
  bios,
  showWordCount = true,
  showCopyButton = true,
  className = "",
}: BioTabsProps) {
  const [activeTab, setActiveTab] = useState(bios[0]?.id || "");
  const [copied, setCopied] = useState(false);

  const activeBio = bios.find((bio) => bio.id === activeTab) || bios[0];

  const handleCopy = async () => {
    if (!activeBio) return;

    try {
      await navigator.clipboard.writeText(activeBio.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = activeBio.content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!bios || bios.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full border border-stroke-subtle bg-surface-secondary p-1">
          {bios.map((bio) => (
            <button
              key={bio.id}
              onClick={() => setActiveTab(bio.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all duration-200 ${
                activeTab === bio.id
                  ? "font-semibold text-surface"
                  : "text-content-secondary hover:text-content"
              }`}
            >
              {activeTab === bio.id && (
                <m.span
                  layoutId="bio-tab-indicator"
                  className="absolute inset-0 rounded-full shadow-md"
                  style={{ backgroundColor: "var(--primary)", zIndex: 0 }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{bio.label}</span>
              {showWordCount && bio.wordCount && (
                <span
                  className={`relative z-10 text-xs ${
                    activeTab === bio.id ? "opacity-70" : "text-content-muted"
                  }`}
                >
                  ({bio.wordCount} words)
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Copy Button */}
        {showCopyButton && (
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-stroke-subtle bg-surface-secondary px-4 py-2 text-sm text-content-secondary transition-all hover:border-[var(--primary)]/50 hover:text-content"
          >
            {copied ? (
              <>
                <svg
                  className="h-4 w-4 text-green-500"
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
                Copied!
              </>
            ) : (
              <>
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
                    d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184"
                  />
                </svg>
                Copy Bio
              </>
            )}
          </button>
        )}
      </div>

      {/* Bio Content */}
      <AnimatePresence mode="wait">
        <m.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-stroke-subtle bg-surface-secondary p-6"
        >
          <div className="prose prose-invert max-w-none">
            {activeBio?.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="text-content-secondary leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
