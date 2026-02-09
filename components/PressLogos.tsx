"use client";

import Image from "next/image";

interface PressLogo {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

interface PressLogosProps {
  /** Section title */
  title?: string;
  /** Array of press/partner logos */
  logos: PressLogo[];
  /** Number of columns */
  columns?: 3 | 4 | 5 | 6;
  /** Logo size variant */
  size?: "sm" | "md" | "lg";
  /** Additional class names */
  className?: string;
}

/**
 * PressLogos Component
 * Grid of press mentions and partner logos
 */
export default function PressLogos({
  title = "As Seen In",
  logos,
  columns = 4,
  size = "md",
  className = "",
}: PressLogosProps) {
  if (!logos || logos.length === 0) {
    return null;
  }

  const columnClasses = {
    3: "grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-3 sm:grid-cols-4 lg:grid-cols-6",
  };

  const sizeClasses = {
    sm: "h-6 sm:h-8",
    md: "h-8 sm:h-10",
    lg: "h-10 sm:h-14",
  };

  const LogoItem = ({ logo }: { logo: PressLogo }) => {
    const image = (
      <div className="flex h-20 items-center justify-center rounded-xl border border-stroke-subtle bg-surface-secondary/30 p-4 transition-all duration-300 hover:border-stroke hover:bg-surface-tertiary/30">
        <Image
          src={logo.logo}
          alt={logo.name}
          width={160}
          height={60}
          className={`${sizeClasses[size]} w-auto object-contain opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0`}
        />
      </div>
    );

    if (logo.url) {
      return (
        <a
          href={logo.url}
          target="_blank"
          rel="noopener noreferrer"
          title={logo.name}
          className="block"
        >
          {image}
        </a>
      );
    }

    return <div title={logo.name}>{image}</div>;
  };

  return (
    <section className={className}>
      {title && (
        <h3 className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-content-muted">
          {title}
        </h3>
      )}

      <div className={`grid gap-4 ${columnClasses[columns]}`}>
        {logos.map((logo) => (
          <LogoItem key={logo.id} logo={logo} />
        ))}
      </div>
    </section>
  );
}
