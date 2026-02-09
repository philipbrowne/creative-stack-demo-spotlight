"use client";

import { useEffect, useRef, useCallback, memo } from "react";
import { AudioTrack } from "./AudioTrack";
import {
  useAudioPlayer,
  type AudioTrack as AudioTrackType,
} from "./AudioPlayer";

export interface AudioPlaylistProps {
  tracks: AudioTrackType[];
  title?: string;
  showDuration?: boolean;
  showDownload?: boolean;
  autoScrollToActive?: boolean;
  className?: string;
}

function AudioPlaylistComponent({
  tracks,
  title,
  showDuration = true,
  showDownload = true,
  autoScrollToActive = true,
  className = "",
}: AudioPlaylistProps) {
  const { currentTrack, isPlaying, play, pause, setPlaylist } =
    useAudioPlayer();
  const trackRefs = useRef<Map<string | number, HTMLDivElement>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);

  // Set playlist when tracks change
  useEffect(() => {
    if (tracks.length > 0) {
      setPlaylist(tracks);
    }
  }, [tracks, setPlaylist]);

  // Scroll active track into view
  useEffect(() => {
    if (!autoScrollToActive || !currentTrack) return;

    const trackElement = trackRefs.current.get(currentTrack.id);
    if (!trackElement) return;

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      trackElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [currentTrack, autoScrollToActive]);

  const setTrackRef = useCallback(
    (id: string | number, element: HTMLDivElement | null) => {
      if (element) {
        trackRefs.current.set(id, element);
      } else {
        trackRefs.current.delete(id);
      }
    },
    [],
  );

  const handlePlay = useCallback(
    (track: AudioTrackType) => {
      play(track);
    },
    [play],
  );

  if (tracks.length === 0) {
    return (
      <div className={`py-12 text-center ${className}`}>
        <p className="text-content-muted">No tracks available</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      {title && (
        <h2 className="mb-4 font-serif text-xl font-semibold text-content">
          {title}
        </h2>
      )}

      <div
        className="space-y-1"
        role="list"
        aria-label={title || "Audio playlist"}
      >
        {tracks.map((track) => {
          const isActive = currentTrack?.id === track.id;
          const isTrackPlaying = isActive && isPlaying;

          return (
            <div key={track.id} ref={(el) => setTrackRef(track.id, el)}>
              <AudioTrack
                track={track}
                isActive={isActive}
                isPlaying={isTrackPlaying}
                onPlay={() => handlePlay(track)}
                onPause={pause}
                showDuration={showDuration}
                showDownload={showDownload}
              />
            </div>
          );
        })}
      </div>

      {/* Track count */}
      <p className="mt-4 text-center text-xs text-content-muted">
        {tracks.length} {tracks.length === 1 ? "track" : "tracks"}
      </p>
    </div>
  );
}

export const AudioPlaylist = memo(AudioPlaylistComponent);
export default AudioPlaylist;
