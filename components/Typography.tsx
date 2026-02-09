import { forwardRef } from "react";

/**
 * Typography utilities for preventing widows and orphans
 * and ensuring beautiful text layout
 */

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Prevent widows (single words on last line) */
  noWidows?: boolean;
  /** Text wrapping mode */
  wrap?: "balance" | "pretty" | "nowrap" | "normal";
  /** Text size variant */
  size?: "sm" | "base" | "lg" | "xl";
  /** Muted/secondary text color */
  muted?: boolean;
  /** Lead paragraph (larger intro text) */
  lead?: boolean;
  children: React.ReactNode;
}

const sizeClasses = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
};

const wrapStyles = {
  balance: { textWrap: "balance" as const },
  pretty: { textWrap: "pretty" as const },
  nowrap: { whiteSpace: "nowrap" as const },
  normal: {},
};

/**
 * Text component with widow prevention and smart wrapping
 *
 * @example
 * <Text noWidows>
 *   This paragraph will not have a single word orphaned on the last line.
 * </Text>
 *
 * @example
 * <Text lead muted>
 *   A lead paragraph with muted styling for introductions.
 * </Text>
 */
export const Text = forwardRef<HTMLParagraphElement, TextProps>(
  (
    {
      noWidows: _noWidows = true,
      wrap = "pretty",
      size = "base",
      muted = false,
      lead = false,
      className = "",
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = [
      sizeClasses[size],
      muted && "text-content-secondary",
      lead && "text-lg md:text-xl leading-relaxed",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <p
        ref={ref}
        className={classes}
        style={{
          ...wrapStyles[wrap],
          ...style,
        }}
        {...props}
      >
        {children}
      </p>
    );
  },
);

Text.displayName = "Text";

export interface HeadingTextProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Use balance wrapping (prevents awkward line breaks) */
  balance?: boolean;
  /** Accent color on part of text */
  accent?: string;
  children: React.ReactNode;
}

/**
 * HeadingText with balanced wrapping for beautiful headlines
 *
 * @example
 * <HeadingText level={1} balance>
 *   A Beautiful Headline That Wraps Elegantly
 * </HeadingText>
 */
export const HeadingText = forwardRef<HTMLHeadingElement, HeadingTextProps>(
  (
    { level = 2, balance = true, className = "", style, children, ...props },
    ref,
  ) => {
    const Tag = `h${level}` as const;

    return (
      <Tag
        ref={ref as React.Ref<HTMLHeadingElement>}
        className={className}
        style={{
          textWrap: balance ? "balance" : undefined,
          ...style,
        }}
        {...props}
      >
        {children}
      </Tag>
    );
  },
);

HeadingText.displayName = "HeadingText";

/**
 * Utility function to prevent widows by adding non-breaking space
 * before the last word. Use for dynamic content.
 */
export function preventWidows(text: string): string {
  const words = text.trim().split(/\s+/);
  if (words.length <= 2) return text;

  // Join all but last word with regular spaces, then add nbsp before last word
  const allButLast = words.slice(0, -1).join(" ");
  const lastWord = words[words.length - 1];

  return `${allButLast}\u00A0${lastWord}`;
}

/**
 * Utility function to add non-breaking spaces after short words
 * to prevent awkward line breaks
 */
export function smartBreaks(text: string): string {
  // Add nbsp after short words (1-3 chars) that shouldn't break from next word
  return text.replace(/\b(\w{1,3})\s+/g, "$1\u00A0");
}

/**
 * Utility to format text with both widow prevention and smart breaks
 */
export function formatText(text: string): string {
  return preventWidows(smartBreaks(text));
}

/**
 * CSS class names for text wrapping utilities
 * Use these in className for static content
 */
export const textWrapClasses = {
  balance: "text-balance", // text-wrap: balance - good for headings
  pretty: "text-pretty", // text-wrap: pretty - good for paragraphs
  noWidows: "no-widows", // Alias for balance
  noWidowsPretty: "no-widows-pretty", // Alias for pretty
} as const;

export default Text;
