import { ReactNode } from "react";

export interface ListProps {
  children: ReactNode;
  className?: string;
  /**
   * List type
   */
  as?: "ul" | "ol";
  /**
   * Bullet style for unordered lists
   * - 'disc': Standard filled disc
   * - 'dash': Em dash bullets
   * - 'arrow': Arrow bullets
   * - 'check': Checkmark bullets
   * - 'primary': Theme-colored square bullets
   */
  bulletStyle?: "disc" | "dash" | "arrow" | "check" | "primary";
  /**
   * Spacing between items
   */
  spacing?: "tight" | "normal" | "relaxed";
}

export interface ListItemProps {
  children: ReactNode;
  className?: string;
}

const spacingClasses = {
  tight: "space-y-1",
  normal: "space-y-2",
  relaxed: "space-y-4",
};

export function ListItem({ children, className = "" }: ListItemProps) {
  return (
    <li
      className={`
        flex gap-3
        text-content-secondary
        before:shrink-0
        before:text-base
        ${className}
      `}
    >
      <span>{children}</span>
    </li>
  );
}

const bulletClasses = {
  disc: "[&>li]:before:content-['•'] [&>li]:before:text-[var(--primary)]",
  dash: "[&>li]:before:content-['—'] [&>li]:before:text-content-muted",
  arrow: "[&>li]:before:content-['→'] [&>li]:before:text-[var(--primary)]",
  check: "[&>li]:before:content-['✓'] [&>li]:before:text-emerald-500",
  primary:
    "[&>li]:before:content-['■'] [&>li]:before:text-[var(--primary)] [&>li]:before:text-[0.5em] [&>li]:before:leading-[2.5]",
};

export default function List({
  children,
  className = "",
  as = "ul",
  bulletStyle = "primary",
  spacing = "normal",
}: ListProps) {
  if (as === "ol") {
    return (
      <ol
        className={`
          ${spacingClasses[spacing]}
          list-none
          counter-reset-[list-counter]
          text-content-secondary
          [&>li]:flex
          [&>li]:gap-3
          [&>li]:counter-increment-[list-counter]
          [&>li]:before:shrink-0
          [&>li]:before:content-[counter(list-counter)_'.']
          [&>li]:before:font-medium
          [&>li]:before:text-[var(--primary)]
          [&>li]:before:tabular-nums
          ${className}
        `}
      >
        {children}
      </ol>
    );
  }

  return (
    <ul
      className={`
        ${spacingClasses[spacing]}
        list-none
        [&>li]:flex
        [&>li]:gap-3
        [&>li]:before:shrink-0
        ${bulletClasses[bulletStyle]}
        ${className}
      `}
    >
      {children}
    </ul>
  );
}
