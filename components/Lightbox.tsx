"use client";

import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Download,
  Loader2,
} from "lucide-react";
import { imageUrl, getBlurDataUrl, getAspectRatioStyle } from "@/lib/image";
import type { SanityGalleryItem } from "@/sanity/lib/queries";

interface LightboxProps {
  item: SanityGalleryItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  // Track touch position for swipe gestures
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 50;

  // Handle touch start
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  }, []);

  // Handle touch move
  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  }, []);

  // Handle touch end - determine swipe direction
  const handleTouchEnd = useCallback(() => {
    if (!touchStartX.current || !touchEndX.current) return;

    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      onNext();
    } else if (isRightSwipe) {
      onPrev();
    }

    // Reset
    touchStartX.current = null;
    touchEndX.current = null;
  }, [onNext, onPrev]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  // Download handler
  const handleDownload = useCallback(async () => {
    const originalUrl = item.image?.asset?.url;
    if (!originalUrl) return;

    setIsDownloading(true);
    try {
      const response = await fetch(originalUrl);
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${item.title || "gallery-image"}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      // Fallback: open in new tab
      window.open(originalUrl, "_blank");
    } finally {
      setIsDownloading(false);
    }
  }, [item.image?.asset?.url, item.title]);

  // Get high-res image URL for lightbox using preset
  const lightboxImageUrl = imageUrl(item.image, { preset: "galleryFull" });

  const blurDataURL = getBlurDataUrl(item.image);
  const aspectRatio = getAspectRatioStyle(item.image);
  const exif = item.image?.asset?.metadata?.exif;
  const categoryLabel = item.categoryRef?.title || item.category || "Gallery";
  const yearLabel = item.date
    ? new Date(item.date).getFullYear().toString()
    : "";

  // Format EXIF data as "Shot on Canon R5 at 85mm f/1.8"
  const exifLabel = useMemo(() => {
    if (!exif) return null;

    const parts: string[] = [];

    // Camera make/model
    const camera = exif.Model || exif.Make;
    if (camera) {
      parts.push(`Shot on ${camera}`);
    }

    // Lens info
    const lensInfo: string[] = [];
    if (exif.FocalLength) {
      lensInfo.push(`${Math.round(exif.FocalLength)}mm`);
    }
    if (exif.FNumber) {
      lensInfo.push(`f/${exif.FNumber}`);
    }

    if (lensInfo.length > 0) {
      if (parts.length > 0) {
        parts.push(`at ${lensInfo.join(" ")}`);
      } else {
        parts.push(lensInfo.join(" "));
      }
    }

    return parts.length > 0 ? parts.join(" ") : null;
  }, [exif]);

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top buttons */}
      <div className="absolute right-2 top-2 z-10 flex items-center gap-2 sm:right-4 sm:top-4 md:right-6 md:top-6">
        {/* Download button */}
        {item.image?.asset?.url && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDownload();
            }}
            disabled={isDownloading}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-2 text-zinc-400 transition-colors active:bg-white/10 active:text-white md:hover:bg-white/10 md:hover:text-white disabled:opacity-50"
            aria-label={isDownloading ? "Downloading..." : "Download image"}
          >
            {isDownloading ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}
        {/* Close button */}
        <button
          onClick={onClose}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full p-2 text-zinc-400 transition-colors active:bg-white/10 active:text-white md:hover:bg-white/10 md:hover:text-white"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation buttons */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white/10 sm:left-4 md:left-6 md:h-12 md:w-12"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-5 w-5 text-white" aria-hidden="true" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white/10 sm:right-4 md:right-6 md:h-12 md:w-12"
        aria-label="Next image"
      >
        <ChevronRight className="h-5 w-5 text-white" aria-hidden="true" />
      </button>

      {/* Image container */}
      <m.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.2 }}
        className="relative mx-4 max-h-[85vh] max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-zinc-900 sm:mx-8 md:mx-16 lg:mx-20"
        onClick={(e) => e.stopPropagation()}
      >
        {lightboxImageUrl ? (
          <div
            className="relative"
            style={{
              aspectRatio: aspectRatio,
              maxHeight: "75vh",
            }}
          >
            <Image
              src={lightboxImageUrl}
              alt={item.title || "Gallery image"}
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100vw, 1280px"
              placeholder={blurDataURL ? "blur" : "empty"}
              blurDataURL={blurDataURL}
              priority
            />
          </div>
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 p-12">
            <div className="flex flex-col items-center gap-4 text-center">
              <Camera className="h-16 w-16 text-zinc-600" strokeWidth={1} />
              <p className="text-sm text-zinc-500">Image not available</p>
            </div>
          </div>
        )}

        {/* Bottom info bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="inline-block rounded-full bg-[var(--primary)]/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--primary)]">
                {categoryLabel}
              </span>
              <h3 className="mt-2 font-serif text-xl font-medium text-white">
                {item.title}
              </h3>
              {item.caption && (
                <p className="mt-1 max-w-md text-sm text-zinc-400">
                  {item.caption}
                </p>
              )}
              {item.credit && (
                <p className="mt-2 text-xs text-zinc-500">
                  Photo by {item.credit}
                </p>
              )}
              {exifLabel && (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                  <Camera className="h-3 w-3" aria-hidden="true" />
                  {exifLabel}
                </p>
              )}
            </div>
            {yearLabel && (
              <span className="text-sm text-zinc-500">{yearLabel}</span>
            )}
          </div>
        </div>
      </m.div>
    </m.div>
  );
}
