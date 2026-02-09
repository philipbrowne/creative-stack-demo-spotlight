"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Clock,
  Film,
  ChevronRight,
  ChevronDown,
  Share2,
  CirclePlay,
} from "lucide-react";
import { urlFor } from "@/sanity/client";
import type { SanityMediaItem } from "@/sanity/lib/queries";
import FilterTabs, { VerticalFilterTabs } from "@/components/FilterTabs";
import { AudioVisualizer, EqualizerBars } from "@/components/AudioVisualizer";

// Extract video ID from YouTube/Vimeo URLs
function getVideoId(url: string): {
  platform: "youtube" | "vimeo" | null;
  id: string | null;
} {
  const youtubeMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/,
  );
  if (youtubeMatch) return { platform: "youtube", id: youtubeMatch[1] };

  const vimeoMatch = url.match(/(?:vimeo\.com\/)(\d+)/);
  if (vimeoMatch) return { platform: "vimeo", id: vimeoMatch[1] };

  return { platform: null, id: null };
}

// Lite YouTube embed - shows thumbnail until clicked
function LiteYouTube({
  videoId,
  title,
  onPlay,
  aspectRatio = "video",
}: {
  videoId: string;
  title: string;
  onPlay?: () => void;
  aspectRatio?: "video" | "wide";
}) {
  const [isActivated, setIsActivated] = useState(false);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  const handleClick = () => {
    setIsActivated(true);
    onPlay?.();
  };

  if (isActivated) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      onClick={handleClick}
      className="group/play absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center bg-zinc-900"
      aria-label={`Play ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbnailUrl}
        alt={`Video thumbnail for ${title}`}
        className="absolute inset-0 h-full w-full object-cover"
        loading={aspectRatio === "wide" ? "eager" : "lazy"}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary)] shadow-lg transition-transform group-hover/play:scale-110 md:h-20 md:w-20">
        <Play
          className="ml-1 h-7 w-7 text-black md:h-8 md:w-8"
          fill="currentColor"
        />
      </div>
      {/* Pulse animation */}
      <m.div
        className="absolute z-0 h-16 w-16 rounded-full bg-[var(--primary)] md:h-20 md:w-20"
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </button>
  );
}

// Featured hero video card
function FeaturedVideoCard({ item }: { item: SanityMediaItem }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const videoInfo = item.url
    ? getVideoId(item.url)
    : { platform: null, id: null };

  const handleShare = async () => {
    const shareData = {
      title: item.title,
      text: `Check out this performance: ${item.title}`,
      url: item.url || window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (item.url) {
        await navigator.clipboard.writeText(item.url);
      }
    } catch {
      // User cancelled share
    }
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-4xl"
    >
      <div className="mb-6 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
          Featured Performance
        </span>
      </div>

      {/* Video card with gold border and shadow glow */}
      <div className="relative rounded-2xl bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--primary)]/5 via-transparent to-transparent p-3 sm:p-4">
        <div className="group relative aspect-video w-full overflow-hidden rounded-lg border border-[var(--primary)]/30 bg-zinc-900 shadow-[0_25px_60px_-12px_rgba(0,0,0,0.7),0_10px_30px_-5px_rgba(0,0,0,0.5),0_0_80px_-20px_rgba(var(--primary-rgb),0.15)] transition-all duration-300 hover:border-[var(--primary)]/50 hover:shadow-[0_25px_60px_-12px_rgba(0,0,0,0.7),0_10px_30px_-5px_rgba(0,0,0,0.5),0_0_100px_-20px_rgba(var(--primary-rgb),0.25)]">
          {showPlayer && videoInfo.platform === "youtube" && videoInfo.id ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoInfo.id}?autoplay=1&rel=0`}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : videoInfo.platform === "youtube" && videoInfo.id ? (
            <LiteYouTube
              videoId={videoInfo.id}
              title={item.title}
              onPlay={() => setShowPlayer(true)}
              aspectRatio="wide"
            />
          ) : item.thumbnail ? (
            <div className="relative h-full w-full">
              <Image
                src={urlFor(item.thumbnail).width(1280).height(720).url()}
                alt={item.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--primary)] shadow-lg transition-transform hover:scale-110"
                >
                  <Play
                    className="ml-1 h-8 w-8 text-black"
                    fill="currentColor"
                  />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--primary)]/10 to-amber-900/20">
              <Film className="h-16 w-16 text-zinc-600" />
            </div>
          )}
        </div>
      </div>

      {/* Video info */}
      <div className="mt-6 text-center">
        {item.category && (
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
            {item.category}
          </p>
        )}
        <div className="mt-2 flex items-center justify-center gap-2">
          <h2 className="font-serif text-xl italic text-zinc-100 md:text-2xl">
            {item.title}
          </h2>
          <button
            onClick={handleShare}
            className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-[var(--primary)]"
            aria-label="Share video"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
        {item.description && (
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            {item.description}
          </p>
        )}
        {item.year && (
          <p className="mt-1 text-xs text-zinc-600">Recorded {item.year}</p>
        )}
      </div>
    </m.div>
  );
}

// Audio list item (playlist style)
function AudioListItem({
  item,
  isActive,
  isPlaying,
  onPlay,
  onPause,
  index,
}: {
  item: SanityMediaItem;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePlayPause = () => {
    if (isActive && isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  return (
    <m.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`group rounded-xl border transition-all duration-200 ${
        isActive
          ? "border-[var(--primary)]/30 bg-[var(--primary)]/5"
          : "border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/5"
      }`}
    >
      <div className="flex items-center gap-4 p-4">
        {/* Play button - Gold CirclePlay icon */}
        <button
          onClick={handlePlayPause}
          className="flex-shrink-0 transition-transform hover:scale-105"
          aria-label={
            isActive && isPlaying ? `Pause ${item.title}` : `Play ${item.title}`
          }
        >
          {isActive && isPlaying ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]">
              <Pause className="h-5 w-5 text-black" />
            </div>
          ) : (
            <CirclePlay
              className="h-10 w-10 text-[var(--primary)] transition-colors group-hover:text-[var(--primary-light)]"
              strokeWidth={1.5}
            />
          )}
        </button>

        {/* Track info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3
              className={`truncate font-serif text-base transition-colors ${
                isActive ? "text-[var(--primary)]" : "text-white"
              }`}
            >
              {item.title}
            </h3>
            {/* Now Playing visualizer */}
            {isActive && isPlaying && (
              <EqualizerBars isPlaying={isPlaying} color="var(--primary)" />
            )}
          </div>
          <p className="truncate text-xs font-medium uppercase tracking-wider text-zinc-500">
            {item.category}
            {item.year && (
              <>
                <span className="mx-2 text-zinc-700">•</span>
                <span className="normal-case tracking-normal">{item.year}</span>
              </>
            )}
          </p>
        </div>

        {/* Duration */}
        {item.duration && (
          <div className="hidden items-center gap-1 text-xs tabular-nums text-zinc-500 sm:flex">
            <Clock className="h-3 w-3" />
            <span>{item.duration}</span>
          </div>
        )}

        {/* Expand button for program notes */}
        {item.description && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white"
            aria-label={isExpanded ? "Hide details" : "Show details"}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      {/* Program Notes (expandable) */}
      <AnimatePresence>
        {isExpanded && item.description && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/5 px-4 py-3">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--primary)]/70">
                Program Notes
              </p>
              <p className="mt-1 text-sm text-zinc-400">{item.description}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}

// Video card for grid display
function VideoCard({ item, index }: { item: SanityMediaItem; index: number }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const videoInfo = item.url
    ? getVideoId(item.url)
    : { platform: null, id: null };

  return (
    <m.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      {/* Thumbnail with rounded corners, gold border, shadow glow */}
      <div className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-zinc-900 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[var(--primary)]/30 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5),0_0_40px_-15px_rgba(var(--primary-rgb),0.15)]">
        {showPlayer && videoInfo.platform === "youtube" && videoInfo.id ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoInfo.id}?autoplay=1&rel=0`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : videoInfo.platform === "youtube" && videoInfo.id ? (
          <LiteYouTube
            videoId={videoInfo.id}
            title={item.title}
            onPlay={() => setShowPlayer(true)}
          />
        ) : item.thumbnail ? (
          <>
            <Image
              src={urlFor(item.thumbnail).width(640).height(360).url()}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] shadow-lg">
                <Play
                  className="ml-0.5 h-6 w-6 text-black"
                  fill="currentColor"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--primary)]/10 to-amber-900/20">
            <Film className="h-10 w-10 text-zinc-600" />
          </div>
        )}

        {/* Duration badge */}
        {item.duration && (
          <div className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white backdrop-blur-sm">
            {item.duration}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mt-3">
        <h3 className="font-serif text-base text-white transition-colors group-hover:text-[var(--primary)]">
          {item.title}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-500">
          {item.category}
          {item.year && ` • ${item.year}`}
        </p>
      </div>
    </m.article>
  );
}

// Empty state - elegant "Coming Soon" design
function EmptyState({ hasAnyMedia }: { hasAnyMedia: boolean }) {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-stroke bg-surface-secondary/50">
        {/* Decorative waveform bars */}
        <div className="flex items-end gap-1">
          {[0.4, 0.7, 1, 0.6, 0.3].map((h, i) => (
            <div
              key={i}
              className="w-1.5 rounded-full bg-[var(--primary)]"
              style={{ height: `${h * 32}px` }}
            />
          ))}
        </div>
      </div>
      <h3 className="mb-3 font-serif text-2xl text-content">
        {hasAnyMedia ? "No Items Match Filter" : "Audio Selections Coming Soon"}
      </h3>
      <p className="max-w-md text-content-secondary">
        {hasAnyMedia
          ? "Try selecting a different category to see more content."
          : "Recordings and audio samples are being prepared. Check back soon."}
      </p>
    </m.div>
  );
}

// Now Playing mini player
function NowPlayingBar({
  item,
  isPlaying,
  onToggle,
  onClose,
}: {
  item: SanityMediaItem | null;
  isPlaying: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <m.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--primary)]/30 bg-zinc-950/95 backdrop-blur-lg md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={onToggle}
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[var(--primary)]"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 text-black" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 text-black" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium text-white">
              {item.title}
            </p>
            {isPlaying && (
              <AudioVisualizer isPlaying={isPlaying} bars={3} size="sm" />
            )}
          </div>
          <p className="truncate text-xs text-zinc-500">{item.category}</p>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-zinc-400 hover:text-white"
          aria-label="Close player"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>
    </m.div>
  );
}

interface MediaPageClientProps {
  mediaItems: SanityMediaItem[];
  featuredMedia: SanityMediaItem[];
}

export default function MediaPageClient({
  mediaItems,
  featuredMedia,
}: MediaPageClientProps) {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(
    new Set(["all"]),
  );
  const [currentlyPlaying, setCurrentlyPlaying] =
    useState<SanityMediaItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Get featured video (first video in featured list, or first video overall)
  const featuredVideo =
    featuredMedia.find((m) => m.type === "video") ||
    mediaItems.find((m) => m.type === "video" && m.isFeatured);

  // Get audio items for playlist
  const audioItems = mediaItems.filter((m) => m.type === "audio");
  const videoItems = mediaItems.filter(
    (m) => m.type === "video" && m._id !== featuredVideo?._id,
  );

  // Filter tabs options
  const filterOptions = [
    { id: "all", label: "All", count: audioItems.length },
    {
      id: "solo",
      label: "Solo",
      count: audioItems.filter((a) => a.category?.toLowerCase() === "solo")
        .length,
    },
    {
      id: "chamber",
      label: "Chamber",
      count: audioItems.filter((a) => a.category?.toLowerCase() === "chamber")
        .length,
    },
    {
      id: "orchestral",
      label: "Orchestral",
      count: audioItems.filter(
        (a) => a.category?.toLowerCase() === "orchestral",
      ).length,
    },
  ].filter((opt) => opt.id === "all" || opt.count > 0);

  // Filter audio items
  const filteredAudio = audioItems.filter((item) => {
    if (activeFilters.has("all")) return true;
    return activeFilters.has(item.category?.toLowerCase() || "");
  });

  const handleFilterChange = (filterId: string) => {
    setActiveFilters((prev) => {
      if (filterId === "all") return new Set(["all"]);

      const newFilters = new Set(prev);
      if (newFilters.has("all")) newFilters.delete("all");

      if (newFilters.has(filterId)) {
        newFilters.delete(filterId);
      } else {
        newFilters.add(filterId);
      }

      if (newFilters.size === 0) return new Set(["all"]);
      return newFilters;
    });
  };

  const handlePlay = useCallback(
    (item: SanityMediaItem) => {
      const audioUrl = item.fileUrl || item.url;
      if (!audioUrl) return;

      if (currentlyPlaying?._id === item._id) {
        // Toggle current track
        if (isPlaying) {
          audioRef.current?.pause();
          setIsPlaying(false);
        } else {
          audioRef.current?.play();
          setIsPlaying(true);
        }
      } else {
        // Play new track
        if (audioRef.current) {
          audioRef.current.pause();
        }
        audioRef.current = new Audio(audioUrl);
        audioRef.current.play();
        audioRef.current.onended = () => setIsPlaying(false);
        setCurrentlyPlaying(item);
        setIsPlaying(true);
      }
    },
    [currentlyPlaying, isPlaying],
  );

  const handlePause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const handleCloseMiniPlayer = useCallback(() => {
    audioRef.current?.pause();
    setCurrentlyPlaying(null);
    setIsPlaying(false);
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const hasAnyMedia = mediaItems.length > 0;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-white/5 pb-8 pt-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-[var(--primary)]/5 blur-3xl" />
          <div className="absolute -left-40 bottom-0 h-60 w-60 rounded-full bg-amber-500/5 blur-3xl" />
        </div>

        <div className="container-content relative">
          <m.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center gap-2 text-sm text-zinc-500"
          >
            <Link href="/" className="transition-colors hover:text-zinc-300">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-zinc-300">Listen</span>
          </m.nav>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-3xl"
          >
            <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
              Listen
            </h1>
            <p className="text-lg text-zinc-400">
              Explore performances, recordings, and behind-the-scenes content.
            </p>
          </m.div>
        </div>
      </section>

      {/* Featured Performance */}
      {featuredVideo && (
        <section className="section-spacing border-b border-white/5">
          <div className="container-content">
            <FeaturedVideoCard item={featuredVideo} />
          </div>
        </section>
      )}

      {/* The Archive - 2 column layout */}
      {(audioItems.length > 0 || videoItems.length > 0) && (
        <section className="section-spacing">
          <div className="container-content">
            <div className="mb-8 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
                The Archive
              </span>
              <p className="mt-2 text-sm text-zinc-400">
                {filteredAudio.length} recording
                {filteredAudio.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
              {/* Sidebar - Filter tabs (desktop) */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 rounded-xl border border-white/5 bg-zinc-900/30 p-4">
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Categories
                  </h3>
                  <VerticalFilterTabs
                    options={filterOptions}
                    activeFilters={activeFilters}
                    onFilterChange={handleFilterChange}
                  />
                </div>
              </aside>

              {/* Main content */}
              <div>
                {/* Mobile filter pills */}
                <div className="mb-6 lg:hidden">
                  <FilterTabs
                    options={filterOptions}
                    activeFilters={activeFilters}
                    onFilterChange={handleFilterChange}
                    onReset={() => setActiveFilters(new Set(["all"]))}
                    size="sm"
                  />
                </div>

                {/* Audio playlist */}
                {filteredAudio.length > 0 ? (
                  <div className="space-y-3">
                    {filteredAudio.map((item, index) => (
                      <AudioListItem
                        key={item._id}
                        item={item}
                        index={index}
                        isActive={currentlyPlaying?._id === item._id}
                        isPlaying={
                          currentlyPlaying?._id === item._id && isPlaying
                        }
                        onPlay={() => handlePlay(item)}
                        onPause={handlePause}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState hasAnyMedia={audioItems.length > 0} />
                )}

                {/* Video grid */}
                {videoItems.length > 0 && (
                  <div className="mt-12">
                    <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                      More Videos
                    </h3>
                    <div className="grid gap-6 sm:grid-cols-2">
                      {videoItems.map((item, index) => (
                        <VideoCard key={item._id} item={item} index={index} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Empty state when no media at all */}
      {!hasAnyMedia && (
        <section className="section-spacing">
          <div className="container-content">
            <EmptyState hasAnyMedia={false} />
          </div>
        </section>
      )}

      {/* Now Playing mini player */}
      <AnimatePresence>
        {currentlyPlaying && (
          <NowPlayingBar
            item={currentlyPlaying}
            isPlaying={isPlaying}
            onToggle={() =>
              isPlaying ? handlePause() : handlePlay(currentlyPlaying)
            }
            onClose={handleCloseMiniPlayer}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
