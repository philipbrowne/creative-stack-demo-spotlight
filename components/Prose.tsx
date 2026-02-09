import { ReactNode } from "react";

export interface ProseProps {
  children: ReactNode;
  className?: string;
  /**
   * Size variant affecting max-width
   * - 'sm': max-w-[50ch] - Narrow column
   * - 'md': max-w-[65ch] - Optimal reading width (default)
   * - 'lg': max-w-[80ch] - Wide column
   * - 'full': No max-width constraint
   */
  size?: "sm" | "md" | "lg" | "full";
}

const sizeClasses = {
  sm: "max-w-[50ch]",
  md: "max-w-[65ch]",
  lg: "max-w-[80ch]",
  full: "",
};

export default function Prose({
  children,
  className = "",
  size = "md",
}: ProseProps) {
  return (
    <div
      className={`
        ${sizeClasses[size]}
        text-content-secondary
        leading-[var(--line-height-body)]
        [&>p]:mb-5
        [&>p]:text-pretty
        [&>h2]:mt-10
        [&>h2]:mb-4
        [&>h2]:font-serif
        [&>h2]:text-2xl
        [&>h2]:font-bold
        [&>h2]:text-content
        [&>h2]:text-balance
        [&>h3]:mt-8
        [&>h3]:mb-3
        [&>h3]:font-serif
        [&>h3]:text-xl
        [&>h3]:font-semibold
        [&>h3]:text-content
        [&>h3]:text-balance
        [&>ul]:mb-5
        [&>ul]:pl-0
        [&>ol]:mb-5
        [&>ol]:pl-0
        [&>blockquote]:my-6
        ${className}
      `.trim()}
    >
      {children}
    </div>
  );
}
