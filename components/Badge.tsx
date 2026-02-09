import { type ReactNode } from "react";

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "outline";
export type BadgeSize = "sm" | "md" | "lg";

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  icon?: ReactNode;
  pulse?: boolean;
}

export default function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
  icon,
  pulse = false,
}: BadgeProps) {
  const baseStyles = `
    inline-flex items-center justify-center gap-1.5
    font-sans font-medium
    rounded-full
    transition-colors duration-200
  `;

  const variantStyles: Record<BadgeVariant, string> = {
    default: `
      bg-surface-secondary text-content-secondary
      border border-stroke-subtle
    `,
    primary: `
      bg-[rgba(var(--primary-rgb),0.15)] text-[var(--primary)]
      border border-[rgba(var(--primary-rgb),0.3)]
    `,
    secondary: `
      bg-surface-secondary text-content-secondary
      border border-stroke-subtle
    `,
    success: `
      bg-emerald-500/15 text-emerald-400
      border border-emerald-500/30
    `,
    warning: `
      bg-amber-500/15 text-amber-400
      border border-amber-500/30
    `,
    error: `
      bg-red-500/15 text-red-400
      border border-red-500/30
    `,
    outline: `
      bg-transparent text-content-secondary
      border border-stroke
      hover:border-stroke hover:text-content
    `,
  };

  const sizeStyles: Record<BadgeSize, string> = {
    sm: "px-2 py-0.5 text-[10px] uppercase tracking-wider",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };

  const iconSizeStyles: Record<BadgeSize, string> = {
    sm: "[&>svg]:h-3 [&>svg]:w-3",
    md: "[&>svg]:h-3.5 [&>svg]:w-3.5",
    lg: "[&>svg]:h-4 [&>svg]:w-4",
  };

  const combinedStyles = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${iconSizeStyles[size]}
    ${className}
  `
    .trim()
    .replace(/\s+/g, " ");

  return (
    <span className={combinedStyles}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
      {icon && !pulse && icon}
      {children}
    </span>
  );
}

// Common badge presets
Badge.Live = function LiveBadge({ className = "" }: { className?: string }) {
  return (
    <Badge variant="error" size="sm" pulse className={className}>
      Live
    </Badge>
  );
};

Badge.New = function NewBadge({ className = "" }: { className?: string }) {
  return (
    <Badge variant="primary" size="sm" className={className}>
      New
    </Badge>
  );
};

Badge.Featured = function FeaturedBadge({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Badge variant="primary" size="sm" className={className}>
      Featured
    </Badge>
  );
};

Badge.Category = function CategoryBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Badge variant="outline" size="sm" className={`uppercase ${className}`}>
      {children}
    </Badge>
  );
};

Badge.Year = function YearBadge({
  year,
  className = "",
}: {
  year: number | string;
  className?: string;
}) {
  return (
    <Badge variant="outline" size="sm" className={className}>
      {year}
    </Badge>
  );
};
