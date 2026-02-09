"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface Logo {
  /** Image source URL */
  src: string;
  /** Alt text for accessibility */
  alt: string;
  /** Optional link URL */
  href?: string;
  /** Width in pixels (height auto-calculated) */
  width?: number;
}

interface LogoWallProps {
  /** Array of logo objects */
  logos: Logo[];
  /** Animation speed in seconds for full cycle */
  speed?: number;
  /** Direction of movement */
  direction?: "left" | "right";
  /** Pause on hover */
  pauseOnHover?: boolean;
  /** Logo height in pixels */
  logoHeight?: number;
  /** Gap between logos in pixels */
  gap?: number;
  /** Additional CSS classes */
  className?: string;
  /** Title above the logo wall */
  title?: string;
}

/**
 * Infinite scrolling logo carousel
 * Creates a seamless marquee effect with duplicated logos
 */
export function LogoWall({
  logos,
  speed = 30,
  direction = "left",
  pauseOnHover = true,
  logoHeight = 40,
  gap = 64,
  className = "",
  title,
}: LogoWallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className={`overflow-hidden ${className}`}>
      {title && (
        <p className="mb-6 text-center text-sm uppercase tracking-wider text-content-muted">
          {title}
        </p>
      )}
      <div
        ref={containerRef}
        className="relative flex"
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      >
        <div
          className="flex items-center"
          style={{
            gap: `${gap}px`,
            animation: `marquee-${direction} ${speed}s linear infinite`,
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {duplicatedLogos.map((logo, index) => (
            <LogoItem
              key={`${logo.alt}-${index}`}
              logo={logo}
              height={logoHeight}
            />
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes marquee-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

function LogoItem({ logo, height }: { logo: Logo; height: number }) {
  const content = (
    <div
      className="flex-shrink-0 opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
      style={{ height }}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width || height * 3}
        height={height}
        className="h-full w-auto object-contain"
      />
    </div>
  );

  if (logo.href) {
    return (
      <a
        href={logo.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {content}
      </a>
    );
  }

  return content;
}

/**
 * Tech Stack Footer Component
 * Displays "Built with" technology logos
 */
interface TechStackProps {
  className?: string;
}

export function TechStack({ className = "" }: TechStackProps) {
  const techLogos = [
    { name: "Next.js", icon: "nextjs" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Sanity", icon: "sanity" },
    { name: "Vercel", icon: "vercel" },
  ];

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-6 ${className}`}
    >
      <span className="text-xs uppercase tracking-wider text-content-muted">
        Built with
      </span>
      <div className="flex items-center gap-4">
        {techLogos.map((tech) => (
          <div key={tech.name} className="group relative" title={tech.name}>
            <TechIcon
              name={tech.icon}
              className="h-5 w-5 text-content-muted transition-colors duration-300 group-hover:text-[var(--primary)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function TechIcon({ name, className }: { name: string; className?: string }) {
  const icons: Record<string, React.ReactNode> = {
    nextjs: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.251 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" />
      </svg>
    ),
    typescript: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
      </svg>
    ),
    tailwind: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
    sanity: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.394 4.398c0 2.01 1.189 3.215 3.592 3.959l2.455.744c2.221.69 3.559 1.964 3.559 4.181 0 .234-.02.461-.054.681V7.606c-.006-1.752-1.102-3.2-3.543-3.96l-2.066-.61C9.052 2.332 7.394.994 7.394.994v3.404zm9.208 8.395c0-1.884-1.075-3.13-3.505-3.874l-2.48-.758C8.454 7.52 7.138 6.37 7.01 4.398v6.35c0 1.783 1.102 3.18 3.518 3.925l2.065.607c2.285.702 3.943 2.073 4.009 4.046v-6.533z" />
      </svg>
    ),
    vercel: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 22.525H0l12-21.05 12 21.05z" />
      </svg>
    ),
  };

  return icons[name] || null;
}

export default LogoWall;
