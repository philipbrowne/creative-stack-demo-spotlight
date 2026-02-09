"use client";

import { memo } from "react";
import Image from "next/image";
import { Play, Download, Clock } from "lucide-react";
import { EqualizerBars } from "./Waveform";
import type { AudioTrack as AudioTrackType } from "./AudioPlayer";

export interface AudioTrackProps {
  track: AudioTrackType;
  isActive?: boolean;
  isPlaying?: boolean;
  onPlay: () => void;
  onPause: () => void;
  showDuration?: boolean;
  showDownload?: boolean;
  className?: string;
}

function AudioTrackComponent({
  track,
  isActive = false,
  isPlaying = false,
  onPlay,
  onPause,
  showDuration = true,
  showDownload = true,
  className = "",
}: AudioTrackProps) {
  const handlePlayPause = () => {
    if (isActive && isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!track.allowDownload || !track.audioUrl) return;

    const link = document.createElement("a");
    link.href = track.audioUrl;
    link.download = `${track.artist || track.composer || "Track"} - ${track.title}.${track.audioUrl.split(".").pop()}`;
    link.click();
  };

  // Format duration string
  const formatDuration = (duration?: number | string): string => {
    if (!duration) return "";
    if (typeof duration === "string") return duration;

    const mins = Math.floor(duration / 60);
    const secs = Math.floor(duration % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={`group relative flex items-center gap-4 rounded-lg px-4 py-3 transition-all duration-200 ${
        isActive
          ? "border-l-4 border-[var(--primary)] bg-surface-secondary"
          : "border-l-4 border-transparent hover:bg-surface-secondary"
      } ${className}`}
      role="listitem"
    >
      {/* Play button / Cover art */}
      <button
        onClick={handlePlayPause}
        className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg"
        aria-label={
          isActive && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`
        }
      >
        {track.coverArt ? (
          <>
            <Image
              src={track.coverArt}
              alt={`Album art for ${track.title}`}
              fill
              className={`object-cover transition-all duration-200 ${
                isActive ? "brightness-50" : "group-hover:brightness-75"
              }`}
              sizes="48px"
            />
            {/* Play/Pause overlay */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                isActive || "opacity-0 group-hover:opacity-100"
              }`}
            >
              {isActive && isPlaying ? (
                <EqualizerBars color="white" />
              ) : (
                <Play className="h-5 w-5 text-white drop-shadow-md" />
              )}
            </div>
          </>
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center rounded-lg transition-colors ${
              isActive
                ? "bg-[var(--primary)] text-surface"
                : "bg-surface-secondary text-content-secondary group-hover:bg-surface-tertiary"
            }`}
          >
            {isActive && isPlaying ? (
              <EqualizerBars color="currentColor" />
            ) : (
              <Play className="h-5 w-5" />
            )}
          </div>
        )}
      </button>

      {/* Track info */}
      <div className="min-w-0 flex-1">
        <h3
          className={`truncate font-serif text-base transition-colors ${
            isActive ? "text-[var(--primary)]" : "text-content"
          }`}
        >
          {track.title}
          {track.isLive && (
            <span className="ml-2 inline-flex items-center rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-red-400">
              Live
            </span>
          )}
        </h3>
        <p className="truncate text-xs font-medium uppercase tracking-wider text-content-muted">
          {track.artist || track.composer}
          {track.category && (
            <>
              <span className="mx-2 text-content-muted">|</span>
              <span className="normal-case tracking-normal">
                {track.category}
              </span>
            </>
          )}
        </p>
      </div>

      {/* Duration */}
      {showDuration && track.duration && (
        <div className="hidden items-center gap-1 text-xs tabular-nums text-content-muted sm:flex">
          <Clock className="h-3 w-3" />
          <span>{formatDuration(track.duration)}</span>
        </div>
      )}

      {/* Download button */}
      {showDownload && track.allowDownload && (
        <button
          onClick={handleDownload}
          className="hidden rounded-lg p-2 text-content-muted transition-colors hover:bg-surface-secondary hover:text-content sm:block"
          aria-label={`Download ${track.title}`}
          title="Download"
        >
          <Download className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export const AudioTrack = memo(AudioTrackComponent);
export default AudioTrack;
