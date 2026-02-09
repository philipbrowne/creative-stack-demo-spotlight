"use client";

import { memo, useState, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Download, FileText, Linkedin, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

interface BioVersion {
  id: string;
  label: string;
  content: string;
}

interface ResumeCardProps {
  /** URL to downloadable resume PDF */
  resumeUrl?: string;
  /** Title for the resume card */
  title?: string;
  /** Description text */
  description?: string;
  /** LinkedIn URL (uses siteConfig.links.linkedin if not provided) */
  linkedinUrl?: string;
  /** Optional alternate bio content for toggle */
  alternateBio?: {
    label: string;
    content: string;
  };
  /** Main bio content (for toggle) */
  mainBio?: {
    label: string;
    content: string;
  };
  /** Additional class names */
  className?: string;
}

/**
 * ResumeCard Component
 *
 * Professional resume download card with gold border styling,
 * glass background, bio toggle, and LinkedIn connect button.
 */
const ResumeCard = memo(function ResumeCard({
  resumeUrl = siteConfig.resumeUrl,
  title = "Professional Resume",
  description = "Download my professional resume and background",
  linkedinUrl = siteConfig.links.linkedin,
  alternateBio,
  mainBio,
  className = "",
}: ResumeCardProps) {
  const [activeBio, setActiveBio] = useState<"main" | "alternate">("main");

  const handleBioChange = useCallback((bioId: "main" | "alternate") => {
    setActiveBio(bioId);
  }, []);

  const hasBioToggle = mainBio && alternateBio;

  const bios: BioVersion[] = hasBioToggle
    ? [
        { id: "main", label: mainBio.label, content: mainBio.content },
        {
          id: "alternate",
          label: alternateBio.label,
          content: alternateBio.content,
        },
      ]
    : [];

  return (
    <div className={`relative ${className}`}>
      {/* Gold border offset frame */}
      <div
        className="pointer-events-none absolute -bottom-2 -right-2 left-2 top-2 rounded-2xl border border-[var(--primary)]"
        aria-hidden="true"
      />

      {/* Main card with glass background */}
      <div
        className="relative rounded-2xl border border-stroke-subtle p-6 shadow-2xl shadow-glow backdrop-blur-xl transition-all duration-300 sm:p-8 [@media(hover:hover)]:hover:border-[var(--primary)]/50"
        style={{
          backgroundColor: "rgba(var(--bg-rgb), 0.85)",
        }}
      >
        {/* Ambient glow */}
        <div
          className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-20 blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--primary) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Header with file icon */}
        <div className="mb-6 flex items-start gap-4">
          <div className="flex h-14 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/10">
            <FileText className="h-6 w-6 text-[var(--primary)]" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-xl font-semibold text-content sm:text-2xl">
              {title}
            </h3>
            <p className="mt-1 text-sm text-content-secondary sm:text-base">
              {description}
            </p>
          </div>
        </div>

        {/* Bio Toggle Section */}
        {hasBioToggle && (
          <div className="mb-6">
            {/* Toggle Pills */}
            <div className="mb-4 flex justify-center">
              <div className="inline-flex rounded-full border border-stroke-subtle bg-surface-secondary p-1">
                {bios.map((bio) => (
                  <button
                    key={bio.id}
                    onClick={() =>
                      handleBioChange(bio.id as "main" | "alternate")
                    }
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all duration-200 ${
                      activeBio === bio.id
                        ? "font-semibold text-surface"
                        : "text-content-secondary hover:text-content"
                    }`}
                  >
                    {activeBio === bio.id && (
                      <m.span
                        layoutId="resume-bio-tab-indicator"
                        className="absolute inset-0 rounded-full shadow-md"
                        style={{ backgroundColor: "var(--primary)", zIndex: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{bio.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bio Content */}
            <AnimatePresence mode="wait">
              <m.div
                key={activeBio}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-4"
              >
                <p className="text-sm leading-relaxed text-content-secondary sm:text-base">
                  {activeBio === "main"
                    ? mainBio.content
                    : alternateBio.content}
                </p>
              </m.div>
            </AnimatePresence>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          {/* Download Button - Large, Primary/Yellow */}
          {resumeUrl && (
            <a
              href={resumeUrl}
              download
              className="btn-primary group relative flex w-full items-center justify-center gap-2 overflow-hidden px-8 py-4 text-base font-semibold sm:w-auto"
            >
              <FileText className="h-5 w-5 flex-shrink-0" />
              <Download className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
              {/* Hover overlay animation */}
              <span
                className="absolute inset-0 translate-y-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0"
                aria-hidden="true"
              />
            </a>
          )}

          {/* LinkedIn Button - Ghost variant */}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-stroke bg-surface-secondary px-6 py-4 text-base font-medium text-content-secondary transition-all duration-200 hover:border-[var(--primary)]/50 hover:text-[var(--primary)] sm:w-auto"
            >
              <Linkedin className="h-5 w-5" />
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-4 w-4 opacity-50" />
            </a>
          )}
        </div>

        {/* Empty state when no resume URL */}
        {!resumeUrl && (
          <div className="text-center">
            <p className="text-sm text-content-muted">
              Resume download will be available soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
});

ResumeCard.displayName = "ResumeCard";

export default ResumeCard;
