"use client";

import Image from "next/image";

interface Logo {
  /** Company/brand name */
  name: string;
  /** Path to logo image */
  src: string;
  /** Optional link */
  href?: string;
}

interface LogoStripProps {
  /** Section title */
  title?: string;
  /** Array of logos to display */
  logos: Logo[];
  /** Visual variant */
  variant?: "default" | "compact" | "featured";
  /** Enable infinite scroll animation */
  animate?: boolean;
  /** Additional class names */
  className?: string;
}

/**
 * LogoStrip Component
 * Displays a row of client/partner/press logos
 */
export default function LogoStrip({
  title = "Featured In",
  logos,
  variant = "default",
  animate = false,
  className = "",
}: LogoStripProps) {
  if (!logos || logos.length === 0) return null;

  const sizeStyles = {
    default: "h-8 sm:h-10",
    compact: "h-6 sm:h-8",
    featured: "h-10 sm:h-14",
  };

  const LogoItem = ({ logo }: { logo: Logo }) => {
    const image = (
      <Image
        src={logo.src}
        alt={logo.name}
        width={160}
        height={60}
        className={`${sizeStyles[variant]} w-auto object-contain opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0`}
      />
    );

    if (logo.href) {
      return (
        <a
          href={logo.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center px-6 sm:px-8"
          title={logo.name}
        >
          {image}
        </a>
      );
    }

    return (
      <div
        className="flex items-center justify-center px-6 sm:px-8"
        title={logo.name}
      >
        {image}
      </div>
    );
  };

  return (
    <section className={`py-12 sm:py-16 ${className}`}>
      {title && (
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-content-muted">
          {title}
        </p>
      )}

      <div className="relative overflow-hidden">
        {/* Gradient masks for scroll effect */}
        {animate && (
          <>
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-surface to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-surface to-transparent" />
          </>
        )}

        <div
          className={`flex items-center ${
            animate ? "animate-marquee" : "flex-wrap justify-center gap-y-6"
          }`}
        >
          {logos.map((logo, index) => (
            <LogoItem key={`${logo.name}-${index}`} logo={logo} />
          ))}
          {/* Duplicate for seamless loop */}
          {animate &&
            logos.map((logo, index) => (
              <LogoItem key={`${logo.name}-dup-${index}`} logo={logo} />
            ))}
        </div>
      </div>

      {/* Marquee animation */}
      {animate && (
        <style jsx global>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      )}
    </section>
  );
}
