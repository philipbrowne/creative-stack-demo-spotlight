"use client";

import { useCallback, useEffect, useRef } from "react";

interface HoverSoundOptions {
  /** Volume level 0-1 */
  volume?: number;
  /** Whether sound is enabled */
  enabled?: boolean;
  /** Custom sound URL (base64 or path) */
  soundUrl?: string;
}

// Tiny click sound as base64 (very small sine wave beep)
const DEFAULT_HOVER_SOUND =
  "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1oa4OPl5mWjoF0aF9cX2pzfYaMkJCMiIJ5bmJcWl1mbHaBjJSVk42HfHBkXFpaXWdxfYmTmJaQiX1xZF1bXGFqd4WRmJeRi4F2amBdX2Vuf4qWmpaQh3xxZF5eYmx3hJGYl5KLgndzaWViZm94hpGXlpGKgXdzamZmanuGkpeWkYuCeHNqZ2drf4aTl5WQin95dGxqbXR/iJOWlI+IfXlzbW1wdoOKkpSRjYZ8eHRwcHR5gYmRk5COiYJ7d3NydXl/hoyRkI2IgXt3dHR2en+FioB4cW1ucHR4fYGEhYSDgn97eXd3eXt+gYSGhoaFg4B9e3p6e31/goWHh4eGhIKAfn19foCChIaHh4eGhIOBf35+f4GDhYeHh4aFg4GAf39/gYOFhoeHhoWDgYB/f3+Bg4WGh4eGhYOBgH9/f4GDhYaHh4aFg4GAf39/gYOFhoeHhoWDgYB/f3+Bg4WGh4eGhYOBgH9/f4GDhYaHh4aFg4GAf39/gYOFhoeHhoWDgYB/f3+Bg4WGh4eGhYOBgH9/f4GDhYaHh4aFg4F/";

/**
 * Hook for playing subtle hover sound effects
 *
 * Usage:
 * ```tsx
 * const playHoverSound = useHoverSound();
 * <button onMouseEnter={playHoverSound}>Hover me</button>
 * ```
 */
export function useHoverSound(options: HoverSoundOptions = {}) {
  const {
    volume = 0.1,
    enabled = true,
    soundUrl = DEFAULT_HOVER_SOUND,
  } = options;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // AudioContext available for advanced audio processing if needed
  const _audioContextRef = useRef<AudioContext | null>(null);

  // Initialize audio on first interaction (browser requirement)
  useEffect(() => {
    if (typeof window === "undefined" || !enabled) return;

    const initAudio = () => {
      if (!audioRef.current) {
        audioRef.current = new Audio(soundUrl);
        audioRef.current.volume = volume;
        audioRef.current.preload = "auto";
      }
    };

    // Initialize on first user interaction
    const handleInteraction = () => {
      initAudio();
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
    };

    document.addEventListener("click", handleInteraction);
    document.addEventListener("keydown", handleInteraction);

    return () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
    };
  }, [enabled, soundUrl, volume]);

  const playSound = useCallback(() => {
    if (!enabled || !audioRef.current) return;

    try {
      // Reset and play
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Silently fail if autoplay is blocked
      });
    } catch {
      // Ignore errors
    }
  }, [enabled]);

  return playSound;
}

/**
 * Hook that returns props to spread on an element for hover sound
 */
export function useHoverSoundProps(options?: HoverSoundOptions) {
  const playSound = useHoverSound(options);

  return {
    onMouseEnter: playSound,
    onFocus: playSound,
  };
}

export default useHoverSound;
