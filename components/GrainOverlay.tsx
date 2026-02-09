"use client";

/**
 * SVG Grain/Noise Overlay Component
 *
 * Creates a subtle film grain texture using SVG feTurbulence filter.
 * Prevents color banding and adds visual depth.
 */

interface GrainOverlayProps {
  /** Opacity of the grain effect (0-1), default 0.03 */
  opacity?: number;
  /** Whether to use fixed positioning (covers viewport) */
  fixed?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function GrainOverlay({
  opacity = 0.03,
  fixed = false,
  className = "",
}: GrainOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inset-0 z-50 mix-blend-overlay ${
        fixed ? "fixed" : "absolute"
      } ${className}`}
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
      }}
    />
  );
}

/**
 * Inline SVG Filter Definition
 * Use this in an SVG element for applying grain to specific elements
 */
export function GrainFilter({ id = "grain-filter" }: { id?: string }) {
  return (
    <svg className="absolute h-0 w-0" aria-hidden="true">
      <defs>
        <filter id={id}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.5" />
            <feFuncG type="linear" slope="0.5" />
            <feFuncB type="linear" slope="0.5" />
            <feFuncA type="linear" slope="0.03" />
          </feComponentTransfer>
          <feBlend mode="overlay" in="SourceGraphic" />
        </filter>
      </defs>
    </svg>
  );
}

export default GrainOverlay;
