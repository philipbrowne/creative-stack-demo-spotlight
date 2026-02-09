"use client";

import { memo } from "react";

// Pre-computed waveform heights for consistent visual representation
const WAVEFORM_HEIGHTS = [
  14.5, 18.2, 21.3, 23.1, 22.8, 20.5, 17.2, 14.8, 15.1, 18.6, 22.4, 24.8, 24.1,
  20.9, 16.5, 13.2, 13.8, 17.9, 22.7, 25.2, 24.6, 21.2, 16.8, 13.5, 14.2, 18.4,
  22.9, 24.9, 23.8, 20.1, 15.9, 13.0, 14.5, 18.8, 23.1, 25.0, 23.5, 19.6, 15.2,
  12.8, 15.0, 19.3, 23.4, 24.7, 22.9, 18.9, 14.6, 12.5, 15.4, 19.8,
];

export interface WaveformProps {
  /** Color of the waveform bars */
  color?: string;
  /** CSS class name */
  className?: string;
  /** Height of the waveform in pixels */
  height?: number;
  /** Number of bars to display */
  barCount?: number;
  /** Width of each bar */
  barWidth?: number;
  /** Gap between bars */
  barGap?: number;
  /** Progress percentage (0-100) for filled portion */
  progress?: number;
  /** Color for the filled/played portion */
  progressColor?: string;
  /** Opacity of the waveform */
  opacity?: number;
}

function WaveformComponent({
  color = "currentColor",
  className = "",
  height = 40,
  barCount = 50,
  barWidth = 2,
  barGap = 2,
  progress = 0,
  progressColor,
  opacity = 0.6,
}: WaveformProps) {
  const totalWidth = barCount * (barWidth + barGap);
  const progressWidth = (progress / 100) * totalWidth;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${height}`}
      className={`h-full w-full ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Background waveform */}
      <g fill={color} opacity={opacity}>
        {WAVEFORM_HEIGHTS.slice(0, barCount).map((barHeight, i) => {
          const scaledHeight = (barHeight / 25) * height;
          const x = i * (barWidth + barGap);
          const y = (height - scaledHeight) / 2;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barWidth}
              height={scaledHeight}
              rx={barWidth / 2}
            />
          );
        })}
      </g>

      {/* Progress overlay */}
      {progress > 0 && progressColor && (
        <g fill={progressColor}>
          <clipPath id="progress-clip">
            <rect x={0} y={0} width={progressWidth} height={height} />
          </clipPath>
          <g clipPath="url(#progress-clip)">
            {WAVEFORM_HEIGHTS.slice(0, barCount).map((barHeight, i) => {
              const scaledHeight = (barHeight / 25) * height;
              const x = i * (barWidth + barGap);
              const y = (height - scaledHeight) / 2;
              return (
                <rect
                  key={`progress-${i}`}
                  x={x}
                  y={y}
                  width={barWidth}
                  height={scaledHeight}
                  rx={barWidth / 2}
                />
              );
            })}
          </g>
        </g>
      )}
    </svg>
  );
}

export const Waveform = memo(WaveformComponent);

// Equalizer animation bars component (shown when playing)
export interface EqualizerBarsProps {
  className?: string;
  barCount?: number;
  color?: string;
}

export function EqualizerBars({
  className = "",
  barCount = 4,
  color = "currentColor",
}: EqualizerBarsProps) {
  // Animation delays for staggered effect
  const delays = ["0s", "0.1s", "0.2s", "0.3s"];

  return (
    <div className={`flex h-4 items-end justify-center gap-0.5 ${className}`}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className="h-4 w-0.5 origin-bottom rounded-full animate-[equalizer_0.5s_ease-in-out_infinite]"
          style={{
            backgroundColor: color,
            animationDelay: delays[i % delays.length],
          }}
        />
      ))}
    </div>
  );
}

export default Waveform;
