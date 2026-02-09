"use client";

import { useState } from "react";
import Image from "next/image";

interface Photo {
  id: string;
  src: string;
  alt: string;
  title?: string;
  downloadUrl?: string;
  credit?: string;
  width?: number;
  height?: number;
}

interface PhotoGridProps {
  /** Array of photos to display */
  photos: Photo[];
  /** Number of columns on desktop */
  columns?: 2 | 3 | 4;
  /** Show hover overlay with download button */
  showDownloadOverlay?: boolean;
  /** Show photo credits */
  showCredits?: boolean;
  /** Additional class names */
  className?: string;
}

/**
 * PhotoGrid Component
 * Responsive photo grid with hover-to-download overlay
 */
export default function PhotoGrid({
  photos,
  columns = 3,
  showDownloadOverlay = true,
  showCredits = true,
  className = "",
}: PhotoGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (!photos || photos.length === 0) {
    return (
      <div className="rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-8 text-center">
        <p className="text-content-muted">No photos available</p>
      </div>
    );
  }

  const columnClasses = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  };

  const handleDownload = async (photo: Photo) => {
    if (!photo.downloadUrl) return;

    try {
      const response = await fetch(photo.downloadUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = photo.title || `photo-${photo.id}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch {
      // Fallback: open in new tab
      window.open(photo.downloadUrl, "_blank");
    }
  };

  return (
    <div className={`grid gap-4 ${columnClasses[columns]} ${className}`}>
      {photos.map((photo) => (
        <div
          key={photo.id}
          className="group relative aspect-square overflow-hidden rounded-xl border border-stroke-subtle bg-surface-secondary"
          onMouseEnter={() => setHoveredId(photo.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          {/* Photo */}
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes={`(max-width: 640px) 100vw, (max-width: 1024px) 50vw, ${100 / columns}vw`}
          />

          {/* Hover Overlay */}
          {showDownloadOverlay && (
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
                hoveredId === photo.id ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Title */}
              {photo.title && (
                <p className="mb-3 px-4 text-center font-medium text-content">
                  {photo.title}
                </p>
              )}

              {/* Download Button */}
              {photo.downloadUrl && (
                <button
                  onClick={() => handleDownload(photo)}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium text-black transition-all hover:scale-105"
                  style={{ backgroundColor: "var(--primary)" }}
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
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                  Download
                </button>
              )}

              {/* Photo Credit */}
              {showCredits && photo.credit && (
                <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-content-secondary">
                  Photo: {photo.credit}
                </p>
              )}
            </div>
          )}

          {/* Always-visible credit (when not hovering) */}
          {showCredits && photo.credit && !showDownloadOverlay && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-surface/80 to-transparent p-3">
              <p className="text-xs text-content-secondary">
                Photo: {photo.credit}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
