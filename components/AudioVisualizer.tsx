"use client";

import { memo } from "react";

export interface AudioVisualizerProps {
  /** Whether the visualizer is animating (playing) */
  isPlaying?: boolean;
  /** Number of bars to display */
  bars?: number;
  /** Color of the bars */
  color?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Additional CSS classes */
  className?: string;
}

/**
 * AudioVisualizer Component
 * Animated CSS bars that mimic audio waveform visualization
 * Used for "Now Playing" indicator
 */
function AudioVisualizerComponent({
  isPlaying = true,
  bars = 4,
  color,
  size = "md",
  className = "",
}: AudioVisualizerProps) {
  const sizeConfig = {
    sm: { height: "h-3", width: "w-0.5", gap: "gap-0.5" },
    md: { height: "h-4", width: "w-1", gap: "gap-0.5" },
    lg: { height: "h-6", width: "w-1.5", gap: "gap-1" },
  };

  const config = sizeConfig[size];

  // Animation delays for each bar to create wave effect
  const delays = [0, 0.15, 0.3, 0.45, 0.1, 0.25, 0.4, 0.05];

  return (
    <div
      className={`flex items-end ${config.gap} ${config.height} ${className}`}
      role="img"
      aria-label={isPlaying ? "Audio playing" : "Audio paused"}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className={`${config.width} rounded-full transition-all`}
          style={{
            backgroundColor: color || "var(--primary)",
            height: isPlaying ? undefined : "25%",
            animation: isPlaying
              ? `audioVisualizerBar 0.8s ease-in-out ${delays[i % delays.length]}s infinite`
              : "none",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes audioVisualizerBar {
          0%,
          100% {
            height: 25%;
          }
          50% {
            height: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export const AudioVisualizer = memo(AudioVisualizerComponent);
export default AudioVisualizer;

/**
 * Inline equalizer bars (compact version)
 */
export function EqualizerBars({
  isPlaying = true,
  color,
  className = "",
}: {
  isPlaying?: boolean;
  color?: string;
  className?: string;
}) {
  return (
    <div className={`flex h-4 items-end gap-0.5 ${className}`}>
      {[0, 0.2, 0.1, 0.3].map((delay, i) => (
        <div
          key={i}
          className="w-0.5 rounded-full"
          style={{
            backgroundColor: color || "var(--primary)",
            height: isPlaying ? undefined : "4px",
            animation: isPlaying
              ? `equalizerBar 0.6s ease-in-out ${delay}s infinite`
              : "none",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes equalizerBar {
          0%,
          100% {
            height: 4px;
          }
          50% {
            height: 16px;
          }
        }
      `}</style>
    </div>
  );
}

/**
 * Waveform-style visualizer (horizontal)
 */
export function WaveformVisualizer({
  isPlaying = true,
  bars = 20,
  color,
  className = "",
}: {
  isPlaying?: boolean;
  bars?: number;
  color?: string;
  className?: string;
}) {
  return (
    <div className={`flex h-8 items-center gap-px ${className}`}>
      {Array.from({ length: bars }).map((_, i) => {
        const baseHeight = Math.sin((i / bars) * Math.PI) * 0.8 + 0.2;
        return (
          <div
            key={i}
            className="w-1 rounded-full"
            style={{
              backgroundColor: color || "var(--primary)",
              height: isPlaying ? undefined : `${baseHeight * 100}%`,
              animation: isPlaying
                ? `waveformBar 1.2s ease-in-out ${(i * 0.05) % 0.6}s infinite`
                : "none",
              opacity: 0.3 + baseHeight * 0.7,
            }}
          />
        );
      })}
      <style jsx>{`
        @keyframes waveformBar {
          0%,
          100% {
            transform: scaleY(0.3);
          }
          50% {
            transform: scaleY(1);
          }
        }
      `}</style>
    </div>
  );
}
