"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Download,
  Share2,
  X,
  Minimize2,
  Loader2,
} from "lucide-react";
import { EqualizerBars } from "./Waveform";
import { AudioProgressMini } from "./AudioProgress";

// Types
export interface AudioTrack {
  id: string | number;
  title: string;
  artist?: string;
  composer?: string;
  audioUrl: string;
  coverArt?: string;
  duration?: number;
  allowDownload?: boolean;
  isLive?: boolean;
  category?: string;
}

interface AudioPlayerContextType {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isMinimized: boolean;
  playlist: AudioTrack[];
  play: (track: AudioTrack) => void;
  pause: () => void;
  toggle: () => void;
  seek: (percentage: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  next: () => void;
  previous: () => void;
  setPlaylist: (tracks: AudioTrack[]) => void;
  toggleMinimize: () => void;
  close: () => void;
}

// Context
const AudioPlayerContext = createContext<AudioPlayerContextType | null>(null);

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    throw new Error("useAudioPlayer must be used within AudioPlayerProvider");
  }
  return context;
}

// Hook to detect if device is mobile
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const checkMobile = () => {
      setIsMobile(
        window.matchMedia("(max-width: 768px)").matches ||
          "ontouchstart" in window ||
          navigator.maxTouchPoints > 0,
      );
    };

    const debouncedCheckMobile = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkMobile, 150);
    };

    checkMobile();
    window.addEventListener("resize", debouncedCheckMobile);
    return () => {
      window.removeEventListener("resize", debouncedCheckMobile);
      clearTimeout(timeoutId);
    };
  }, []);

  return isMobile;
}

// Hook to respect user's reduced motion preference
function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReducedMotion;
}

// Format time in mm:ss or h:mm:ss
function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return "0:00";

  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

// Provider Component
export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [playlist, setPlaylist] = useState<AudioTrack[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    if (typeof window !== "undefined") {
      return parseFloat(localStorage.getItem("audioVolume") || "1");
    }
    return 1;
  });
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("audioMuted") === "true";
    }
    return false;
  });

  // Persist volume settings
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("audioVolume", volume.toString());
      localStorage.setItem("audioMuted", isMuted.toString());
    }
  }, [volume, isMuted]);

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = "metadata";
    }

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      const prog =
        audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0;
      setProgress(prog);
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
      setIsLoading(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      // Auto-play next if there's a playlist
      const currentIndex = playlist.findIndex((t) => t.id === currentTrack?.id);
      if (currentIndex !== -1 && currentIndex < playlist.length - 1) {
        const nextTrack = playlist[currentIndex + 1];
        play(nextTrack);
      }
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("error", handleError);
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlist, currentTrack]);

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Fade in audio
  const fadeIn = useCallback(
    (audio: HTMLAudioElement) => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      const targetVolume = isMuted ? 0 : volume;
      audio.volume = 0;
      audio.play().catch(() => {});

      const steps = 10;
      const stepTime = 30;
      let currentStep = 0;

      fadeIntervalRef.current = setInterval(() => {
        currentStep++;
        audio.volume = Math.min(
          targetVolume,
          targetVolume * (currentStep / steps),
        );
        if (currentStep >= steps) {
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
      }, stepTime);
    },
    [volume, isMuted],
  );

  // Fade out audio
  const fadeOut = useCallback(
    (audio: HTMLAudioElement) => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      const startVolume = audio.volume;
      const steps = 10;
      const stepTime = 30;
      let currentStep = 0;

      fadeIntervalRef.current = setInterval(() => {
        currentStep++;
        audio.volume = Math.max(0, startVolume * (1 - currentStep / steps));
        if (currentStep >= steps) {
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
          audio.pause();
          audio.volume = isMuted ? 0 : volume;
          setIsPlaying(false);
        }
      }, stepTime);
    },
    [volume, isMuted],
  );

  const play = useCallback(
    (track: AudioTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (currentTrack?.id !== track.id) {
        audio.src = track.audioUrl;
        audio.load();
        setCurrentTrack(track);
        setProgress(0);
        setCurrentTime(0);
        setIsLoading(true);
      }

      fadeIn(audio);
      setIsPlaying(true);
    },
    [currentTrack, fadeIn],
  );

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    fadeOut(audio);
  }, [fadeOut]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else if (currentTrack) {
      const audio = audioRef.current;
      if (audio) {
        fadeIn(audio);
        setIsPlaying(true);
      }
    }
  }, [isPlaying, currentTrack, pause, fadeIn]);

  const seek = useCallback((percentage: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = percentage * audio.duration;
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
    if (newVolume > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const next = useCallback(() => {
    const currentIndex = playlist.findIndex((t) => t.id === currentTrack?.id);
    if (currentIndex !== -1 && currentIndex < playlist.length - 1) {
      play(playlist[currentIndex + 1]);
    }
  }, [playlist, currentTrack, play]);

  const previous = useCallback(() => {
    const currentIndex = playlist.findIndex((t) => t.id === currentTrack?.id);
    if (currentIndex > 0) {
      play(playlist[currentIndex - 1]);
    }
  }, [playlist, currentTrack, play]);

  const toggleMinimize = useCallback(() => {
    setIsMinimized((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.src = "";
    }
    setCurrentTrack(null);
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  const value: AudioPlayerContextType = {
    currentTrack,
    isPlaying,
    progress,
    currentTime,
    duration,
    volume,
    isMuted,
    isMinimized,
    playlist,
    play,
    pause,
    toggle,
    seek,
    setVolume,
    toggleMute,
    next,
    previous,
    setPlaylist,
    toggleMinimize,
    close,
  };

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
      {currentTrack && <PersistentPlayer isLoading={isLoading} />}
    </AudioPlayerContext.Provider>
  );
}

// Persistent Footer Player Component
function PersistentPlayer({ isLoading }: { isLoading: boolean }) {
  const {
    currentTrack,
    isPlaying,
    progress,
    currentTime,
    duration,
    volume,
    isMuted,
    isMinimized,
    playlist,
    toggle,
    seek,
    setVolume,
    toggleMute,
    next,
    previous,
    toggleMinimize,
    close,
  } = useAudioPlayer();

  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const currentIndex = playlist.findIndex((t) => t.id === currentTrack?.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex !== -1 && currentIndex < playlist.length - 1;

  const handleDownload = () => {
    if (!currentTrack?.allowDownload || !currentTrack.audioUrl) return;
    const link = document.createElement("a");
    link.href = currentTrack.audioUrl;
    link.download = `${currentTrack.artist || currentTrack.composer || "Track"} - ${currentTrack.title}.${currentTrack.audioUrl.split(".").pop()}`;
    link.click();
  };

  const handleShare = async () => {
    if (!currentTrack) return;
    const shareText =
      `${currentTrack.artist || currentTrack.composer || ""} - ${currentTrack.title}`.trim();

    try {
      if (navigator.share) {
        await navigator.share({
          title: shareText,
          text: `Listen to ${currentTrack.title}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(
          `${shareText} - ${window.location.href}`,
        );
      }
    } catch {
      // User cancelled or error
    }
  };

  if (!currentTrack) return null;

  // Mini player for mobile
  if (isMobile && isMinimized) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-[9999] safe-area-bottom">
        <div className="glass-panel border-t border-stroke-subtle px-4 py-2">
          {/* Progress bar at top */}
          <AudioProgressMini
            progress={progress}
            onSeek={seek}
            className="mb-2"
          />

          <div className="flex items-center gap-3">
            {/* Cover art */}
            {currentTrack.coverArt && (
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={currentTrack.coverArt}
                  alt={`Album art for ${currentTrack.title}`}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Track info */}
            <div
              className="min-w-0 flex-1 cursor-pointer"
              onClick={toggleMinimize}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleMinimize();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={isMinimized ? "Expand player" : "Minimize player"}
            >
              <p className="truncate text-sm font-medium text-content">
                {currentTrack.title}
              </p>
              <p className="truncate text-xs text-content-secondary">
                {currentTrack.artist || currentTrack.composer}
              </p>
            </div>

            {/* Controls - 48px touch targets for WCAG compliance */}
            <button
              onClick={toggle}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)] text-zinc-950"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : isPlaying && !prefersReducedMotion ? (
                <EqualizerBars color="currentColor" />
              ) : isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" />
              )}
            </button>

            <button
              onClick={close}
              className="flex h-12 w-12 items-center justify-center text-content-secondary hover:text-content"
              aria-label="Close player"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Full player (desktop or expanded mobile)
  return (
    <div className="fixed inset-x-0 bottom-0 z-[9999] safe-area-bottom">
      <div className="glass-panel border-t border-stroke-subtle">
        {/* Progress bar at top */}
        <div className="h-1 w-full bg-surface-secondary">
          <div
            className="h-full bg-[var(--primary)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="container-content">
          <div className="flex items-center gap-4 py-3">
            {/* Cover art */}
            {currentTrack.coverArt && (
              <div className="relative hidden h-14 w-14 shrink-0 overflow-hidden rounded-lg sm:block">
                <Image
                  src={currentTrack.coverArt}
                  alt={`Album art for ${currentTrack.title}`}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Track info */}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-content">
                {currentTrack.title}
              </p>
              <p className="truncate text-sm text-content-secondary">
                {currentTrack.artist || currentTrack.composer}
                {currentTrack.isLive && (
                  <span className="ml-2 rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] font-medium uppercase text-red-400">
                    Live
                  </span>
                )}
              </p>
            </div>

            {/* Playback controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={previous}
                disabled={!hasPrevious}
                className="hidden p-2 text-content-secondary transition-colors hover:text-content disabled:opacity-30 sm:block"
                aria-label="Previous track"
              >
                <SkipBack className="h-5 w-5" />
              </button>

              <button
                onClick={toggle}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)] text-zinc-950 transition-transform hover:scale-105 active:scale-95"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : isPlaying && !prefersReducedMotion ? (
                  <EqualizerBars color="currentColor" />
                ) : isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5" />
                )}
              </button>

              <button
                onClick={next}
                disabled={!hasNext}
                className="hidden p-2 text-content-secondary transition-colors hover:text-content disabled:opacity-30 sm:block"
                aria-label="Next track"
              >
                <SkipForward className="h-5 w-5" />
              </button>
            </div>

            {/* Time display */}
            <div className="hidden min-w-[100px] text-center text-xs tabular-nums text-content-secondary sm:block">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>

            {/* Volume control (desktop only) */}
            <div
              className="relative hidden items-center gap-2 sm:flex"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <button
                onClick={toggleMute}
                className="p-2 text-content-secondary transition-colors hover:text-content"
                aria-label={isMuted || volume === 0 ? "Unmute" : "Mute"}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-5 w-5" />
                ) : (
                  <Volume2 className="h-5 w-5" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-200 ${
                  showVolumeSlider ? "w-20 opacity-100" : "w-0 opacity-0"
                }`}
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  aria-label="Volume control"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round((isMuted ? 0 : volume) * 100)}
                  className="h-1 w-20 cursor-pointer appearance-none rounded-full bg-surface-tertiary [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--primary)]"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-1">
              {currentTrack.allowDownload && (
                <button
                  onClick={handleDownload}
                  className="hidden p-2 text-content-secondary transition-colors hover:text-content sm:block"
                  title="Download"
                  aria-label="Download track"
                >
                  <Download className="h-5 w-5" />
                </button>
              )}

              <button
                onClick={handleShare}
                className="hidden p-2 text-content-secondary transition-colors hover:text-content sm:block"
                title="Share"
                aria-label="Share track"
              >
                <Share2 className="h-5 w-5" />
              </button>

              {isMobile && (
                <button
                  onClick={toggleMinimize}
                  className="p-2 text-content-secondary transition-colors hover:text-content"
                  aria-label="Minimize player"
                >
                  <Minimize2 className="h-5 w-5" />
                </button>
              )}

              <button
                onClick={close}
                className="p-2 text-content-secondary transition-colors hover:text-content"
                title="Close"
                aria-label="Close player"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Play button component for triggering playback
export function PlayButton({
  track,
  size = "md",
  variant = "solid",
  showPulse = true,
  className = "",
}: {
  track: AudioTrack;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline" | "ghost";
  showPulse?: boolean;
  className?: string;
}) {
  const { currentTrack, isPlaying, play, pause } = useAudioPlayer();
  const prefersReducedMotion = useReducedMotion();

  const isCurrentTrack = currentTrack?.id === track.id;
  const isThisPlaying = isCurrentTrack && isPlaying;

  const handleClick = () => {
    if (isThisPlaying) {
      pause();
    } else {
      play(track);
    }
  };

  const sizeStyles = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  const variantStyles = {
    solid: "bg-[var(--primary)] text-zinc-950 hover:bg-[var(--primary-light)]",
    outline:
      "border-2 border-[var(--primary)] bg-transparent text-[var(--primary)] hover:bg-[var(--primary)] hover:text-zinc-950",
    ghost: "bg-surface-secondary text-content hover:bg-surface-tertiary",
  };

  return (
    <div className="relative inline-flex">
      {/* Pulse ring when playing */}
      {isThisPlaying && showPulse && !prefersReducedMotion && (
        <span
          className={`absolute inset-0 rounded-full bg-[var(--primary)] animate-play-pulse`}
          aria-hidden="true"
        />
      )}

      <button
        onClick={handleClick}
        className={`relative flex items-center justify-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        aria-label={isThisPlaying ? "Pause" : "Play"}
      >
        {isThisPlaying && !prefersReducedMotion ? (
          <EqualizerBars color="currentColor" />
        ) : isThisPlaying ? (
          <Pause className={iconSizes[size]} />
        ) : (
          <Play className={`${iconSizes[size]} ml-0.5`} />
        )}
      </button>
    </div>
  );
}

export default AudioPlayerProvider;
