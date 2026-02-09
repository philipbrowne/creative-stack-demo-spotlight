"use client";

import { useRef, useState } from "react";

export interface VideoPlayerProps {
  /** Video source URL */
  src: string;
  /** Poster image URL */
  poster?: string;
  /** Video title for accessibility */
  title?: string;
  /** Aspect ratio class (default: aspect-video) */
  aspectRatio?: string;
  /** Additional CSS classes */
  className?: string;
  /** Enable autoplay (will be muted) */
  autoPlay?: boolean;
  /** Enable loop */
  loop?: boolean;
  /** Show controls */
  controls?: boolean;
  /** Preload behavior */
  preload?: "auto" | "metadata" | "none";
}

/**
 * VideoPlayer - Optimized video component with performance defaults
 *
 * Features:
 * - Muted by default for autoplay compatibility
 * - Lazy loading with preload="metadata"
 * - Plays inline on mobile (no fullscreen hijack)
 * - Accessible with title attribute
 */
export default function VideoPlayer({
  src,
  poster,
  title,
  aspectRatio = "aspect-video",
  className = "",
  autoPlay = false,
  loop = false,
  controls = true,
  preload = "metadata",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [hasError, setHasError] = useState(false);

  const handlePlayPause = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  if (hasError) {
    return (
      <div
        className={`${aspectRatio} flex items-center justify-center rounded-xl bg-surface-secondary ${className}`}
      >
        <p className="text-sm text-content-muted">Video unavailable</p>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${aspectRatio} ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        title={title}
        className="h-full w-full object-cover"
        // Performance optimizations
        muted // Required for autoplay, also better for UX
        autoPlay={autoPlay}
        loop={loop}
        controls={controls}
        preload={preload}
        playsInline // Prevents fullscreen on iOS
        disablePictureInPicture
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Custom play button overlay (shown when controls are hidden) */}
      {!controls && !isPlaying && (
        <button
          onClick={handlePlayPause}
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity hover:bg-black/40"
          aria-label="Play video"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-zinc-900 transition-transform hover:scale-110">
            <svg
              className="ml-1 h-8 w-8"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      )}
    </div>
  );
}

/**
 * BackgroundVideo - Full-width background video with overlay
 */
export function BackgroundVideo({
  src,
  poster,
  overlay = true,
  overlayOpacity = 0.5,
  className = "",
}: {
  src: string;
  poster?: string;
  overlay?: boolean;
  overlayOpacity?: number;
  className?: string;
}) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        src={src}
        poster={poster}
        className="h-full w-full object-cover"
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
      />
      {overlay && (
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
      )}
    </div>
  );
}
