"use client";

import { memo } from "react";
import Image from "next/image";

export interface AlbumArtProps {
  imageUrl?: string | null;
  alt: string;
  isPlaying?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  showVinyl?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "h-12 w-12",
  md: "h-16 w-16",
  lg: "h-24 w-24",
  xl: "h-32 w-32",
};

const vinylSizes = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20",
  xl: "h-28 w-28",
};

function AlbumArtComponent({
  imageUrl,
  alt,
  isPlaying = false,
  size = "md",
  showVinyl = true,
  className = "",
}: AlbumArtProps) {
  const hasImage = !!imageUrl;

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Vinyl record (visible when playing) */}
      {showVinyl && (
        <div
          className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${
            isPlaying ? "translate-x-1/4" : "translate-x-0"
          }`}
        >
          <div
            className={`${vinylSizes[size]} rounded-full bg-zinc-900 ${
              isPlaying ? "animate-spin-slow" : ""
            }`}
            style={{
              backgroundImage: `
                radial-gradient(circle at center,
                  #1a1a1a 0%,
                  #1a1a1a 15%,
                  #0d0d0d 15%,
                  #0d0d0d 17%,
                  #1a1a1a 17%,
                  #1a1a1a 33%,
                  #0d0d0d 33%,
                  #0d0d0d 35%,
                  #1a1a1a 35%,
                  #1a1a1a 51%,
                  #0d0d0d 51%,
                  #0d0d0d 53%,
                  #1a1a1a 53%,
                  #1a1a1a 69%,
                  #0d0d0d 69%,
                  #0d0d0d 71%,
                  #1a1a1a 71%,
                  #1a1a1a 100%
                )
              `,
              boxShadow:
                "inset 0 0 10px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            {/* Center label */}
            <div
              className="absolute left-1/2 top-1/2 h-1/3 w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--primary-light) 100%)",
              }}
            />
            {/* Center hole */}
            <div className="absolute left-1/2 top-1/2 h-[8%] w-[8%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-950" />
          </div>
        </div>
      )}

      {/* Album cover */}
      <div
        className={`relative z-10 ${sizeClasses[size]} overflow-hidden rounded-lg shadow-lg transition-transform duration-300`}
      >
        {hasImage ? (
          <Image
            src={imageUrl}
            alt={alt}
            fill
            className="object-cover"
            draggable={false}
            sizes={`(max-width: 768px) ${size === "xl" ? "128px" : size === "lg" ? "96px" : "64px"}, ${size === "xl" ? "128px" : size === "lg" ? "96px" : "64px"}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-secondary">
            <svg
              className="h-1/2 w-1/2 text-content-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export const AlbumArt = memo(AlbumArtComponent);
export default AlbumArt;
