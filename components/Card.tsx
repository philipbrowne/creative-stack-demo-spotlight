import Link from "next/link";
import Image from "next/image";
import { type ReactNode } from "react";

export type CardVariant = "default" | "featured" | "subtle";

export interface CardProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  variant?: CardVariant;
}

export interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  href,
  className = "",
  onClick,
  variant = "default",
}: CardProps) {
  const baseStyles = `
    group relative overflow-hidden rounded-theme-lg
    transition-all duration-500 ease-out
  `;

  const variantStyles = {
    default: `
      bg-surface-card border border-stroke
      shadow-elevation-2
      hover:border-[var(--border-hover)] hover:shadow-elevation-3
      hover:-translate-y-1
    `,
    featured: `
      bg-gradient-to-br from-surface-card to-surface
      border border-[rgba(var(--primary-rgb),0.2)]
      shadow-elevation-2
      hover:border-[rgba(var(--primary-rgb),0.5)] hover:shadow-elevation-3
      hover:-translate-y-2
    `,
    subtle: `
      bg-surface border border-stroke-subtle
      hover:bg-surface-card hover:border-stroke
      hover:shadow-elevation-2
    `,
  };

  const glowStyles = `
    before:absolute before:inset-0 before:-z-10
    before:rounded-theme-lg before:opacity-0
    before:transition-opacity before:duration-500
    before:bg-gradient-to-r before:from-transparent before:via-[rgba(var(--primary-rgb),0.1)] before:to-transparent
    hover:before:opacity-100
  `;

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${glowStyles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={`block ${combinedStyles}`}>
        {/* Inner glow effect on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(var(--primary-rgb),0.5)] to-transparent" />
        </div>
        {children}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} className={combinedStyles}>
        {/* Inner glow effect on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(var(--primary-rgb),0.5)] to-transparent" />
        </div>
        {children}
      </button>
    );
  }

  return (
    <div className={combinedStyles}>
      {/* Inner glow effect on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(var(--primary-rgb),0.5)] to-transparent" />
      </div>
      {children}
    </div>
  );
}

// Convenience sub-components for consistent card content structure
Card.Image = function CardImage({
  src,
  alt,
  className = "",
  priority = false,
}: CardImageProps) {
  return (
    <div className={`relative aspect-video overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        priority={priority}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
    </div>
  );
};

Card.Content = function CardContent({
  children,
  className = "",
}: CardContentProps) {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

Card.Title = function CardTitle({ children, className = "" }: CardTitleProps) {
  return (
    <h3
      className={`font-serif text-xl font-bold text-content transition-colors group-hover:text-[var(--primary)] ${className}`}
    >
      {children}
    </h3>
  );
};

Card.Description = function CardDescription({
  children,
  className = "",
}: CardDescriptionProps) {
  return (
    <p className={`mt-2 font-sans text-sm text-content-secondary ${className}`}>
      {children}
    </p>
  );
};

Card.Footer = function CardFooter({
  children,
  className = "",
}: CardFooterProps) {
  return (
    <div
      className={`mt-4 flex items-center justify-between border-t border-stroke-subtle pt-4 ${className}`}
    >
      {children}
    </div>
  );
};
