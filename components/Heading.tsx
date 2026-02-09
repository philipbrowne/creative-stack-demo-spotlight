import { ReactNode, ElementType } from "react";

export interface HeadingProps {
  children: ReactNode;
  className?: string;
  /**
   * Semantic heading level
   */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /**
   * Visual size variant (defaults to matching `as` level)
   * - 'display': Hero-level sizing
   * - '1': h1 sizing
   * - '2': h2 sizing
   * - '3': h3 sizing
   * - '4': h4 sizing
   */
  size?: "display" | "1" | "2" | "3" | "4";
  /**
   * Color variant
   */
  color?: "default" | "primary" | "muted";
}

const sizeClasses = {
  display: "text-5xl sm:text-6xl lg:text-7xl tracking-[-0.03em]",
  "1": "text-4xl sm:text-5xl lg:text-6xl tracking-[-0.025em]",
  "2": "text-3xl sm:text-4xl lg:text-5xl tracking-[-0.02em]",
  "3": "text-2xl sm:text-3xl tracking-[-0.015em]",
  "4": "text-xl sm:text-2xl tracking-[-0.01em]",
};

const colorClasses = {
  default: "text-content",
  primary: "text-[var(--primary)]",
  muted: "text-content-secondary",
};

export default function Heading({
  children,
  className = "",
  as = "h2",
  size,
  color = "default",
}: HeadingProps) {
  const Tag = as as ElementType;

  // Default size based on heading level
  const effectiveSize =
    size ?? (as === "h1" ? "1" : as === "h2" ? "2" : as === "h3" ? "3" : "4");

  return (
    <Tag
      className={`
        font-serif
        font-bold
        leading-[var(--line-height-heading)]
        text-balance
        text-wrap-balance
        ${sizeClasses[effectiveSize]}
        ${colorClasses[color]}
        ${className}
      `.trim()}
    >
      {children}
    </Tag>
  );
}
