"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { X, Play, Clock } from "lucide-react";

export interface VideoReelItem {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration?: string;
  category?: string;
  year?: number;
  featured?: boolean;
}

interface VideoReelProps {
  videos: VideoReelItem[];
  columns?: 2 | 3;
  showCategories?: boolean;
  className?: string;
}

interface VideoLightboxProps {
  video: VideoReelItem;
  onClose: () => void;
}

/**
 * Video Lightbox Component
 * Displays video in a modal overlay with close functionality
 */
function VideoLightbox({ video, onClose }: VideoLightboxProps) {
  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Determine embed URL based on video source
  const getEmbedUrl = (url: string): string => {
    // YouTube
    const youtubeMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    );
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&rel=0`;
    }

    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }

    // Direct video URL (mp4, etc.)
    return url;
  };

  const embedUrl = getEmbedUrl(video.videoUrl);
  const isDirectVideo = embedUrl === video.videoUrl;

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 md:right-6 md:top-6"
        aria-label="Close video"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Video container */}
      <m.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.2 }}
        className="relative mx-4 w-full max-w-5xl overflow-hidden rounded-lg bg-black sm:mx-8 md:mx-16"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video title bar */}
        <div className="bg-zinc-900 px-4 py-3">
          <h3 className="font-semibold text-white">{video.title}</h3>
          {video.description && (
            <p className="mt-1 text-sm text-zinc-400">{video.description}</p>
          )}
        </div>

        {/* Video player */}
        <div className="relative aspect-video w-full bg-black">
          {isDirectVideo ? (
            <video
              src={embedUrl}
              controls
              autoPlay
              className="h-full w-full"
              playsInline
            >
              <track kind="captions" />
            </video>
          ) : (
            <iframe
              src={embedUrl}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={video.title}
            />
          )}
        </div>
      </m.div>
    </m.div>
  );
}

/**
 * VideoReel Component
 *
 * Grid of video thumbnails with 16:9 aspect ratio:
 * - Play button overlay on hover
 * - Duration badge
 * - Opens video in lightbox
 *
 * Designed for actor demo reels, scene clips, and showreels.
 */
export function VideoReel({
  videos,
  columns = 2,
  showCategories = true,
  className = "",
}: VideoReelProps) {
  const [activeVideo, setActiveVideo] = useState<VideoReelItem | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleOpen = useCallback((video: VideoReelItem) => {
    setActiveVideo(video);
  }, []);

  const handleClose = useCallback(() => {
    setActiveVideo(null);
  }, []);

  if (!videos || videos.length === 0) {
    return (
      <div className="rounded-lg border border-stroke-subtle bg-surface-secondary/30 p-12 text-center">
        <Play className="mx-auto mb-4 h-12 w-12 text-content-muted opacity-50" />
        <p className="text-content-muted">No videos available</p>
      </div>
    );
  }

  const columnClasses = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  };

  return (
    <>
      <div className={`grid gap-6 ${columnClasses[columns]} ${className}`}>
        {videos.map((video, index) => (
          <m.article
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => handleOpen(video)}
            onMouseEnter={() => setHoveredId(video.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Thumbnail Container */}
            <div className="relative aspect-video overflow-hidden rounded-lg border border-stroke-subtle bg-surface-secondary">
              {/* Thumbnail Image */}
              <Image
                src={video.thumbnailUrl}
                alt={`Thumbnail for ${video.title}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes={`(max-width: 768px) 100vw, ${columns === 2 ? "50vw" : "33vw"}`}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

              {/* Play Button */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  hoveredId === video.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-[var(--primary)] text-black shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7" fill="currentColor" />
                </div>
              </div>

              {/* Duration Badge */}
              {video.duration && (
                <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded bg-black/70 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  <Clock className="h-3 w-3" />
                  {video.duration}
                </div>
              )}

              {/* Category Badge */}
              {showCategories && video.category && (
                <div className="absolute left-3 top-3 rounded bg-[var(--primary)]/90 px-2 py-1 text-xs font-bold uppercase tracking-wider text-black">
                  {video.category}
                </div>
              )}

              {/* Featured Badge */}
              {video.featured && (
                <div className="absolute right-3 top-3 rounded bg-white/90 px-2 py-1 text-xs font-bold uppercase tracking-wider text-black">
                  Featured
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="mt-3 space-y-1">
              <h3 className="font-semibold text-content transition-colors group-hover:text-[var(--primary)]">
                {video.title}
              </h3>
              {video.description && (
                <p className="line-clamp-2 text-sm text-content-muted">
                  {video.description}
                </p>
              )}
              {video.year && (
                <p className="text-xs text-content-muted">{video.year}</p>
              )}
            </div>
          </m.article>
        ))}
      </div>

      {/* Video Lightbox */}
      <AnimatePresence>
        {activeVideo && (
          <VideoLightbox video={activeVideo} onClose={handleClose} />
        )}
      </AnimatePresence>
    </>
  );
}

export default VideoReel;
