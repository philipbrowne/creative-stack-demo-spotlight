import { forwardRef } from "react";

export interface WrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum width variant */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Horizontal padding */
  padding?: "none" | "sm" | "md" | "lg";
  /** Center content horizontally */
  center?: boolean;
  /** Apply section vertical spacing */
  section?: boolean;
  /** HTML element to render */
  as?: "div" | "section" | "article" | "main" | "aside";
  children: React.ReactNode;
}

const sizeClasses = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-[var(--content-max-width)]",
};

const paddingClasses = {
  none: "",
  sm: "px-4",
  md: "px-4 sm:px-6 lg:px-8",
  lg: "px-6 sm:px-8 lg:px-12",
};

/**
 * Wrapper component for consistent page layout and content width
 *
 * @example
 * // Basic content wrapper
 * <Wrapper size="lg" padding="md">
 *   <h1>Page Title</h1>
 * </Wrapper>
 *
 * @example
 * // Section with vertical spacing
 * <Wrapper as="section" section size="xl" padding="md">
 *   <SectionContent />
 * </Wrapper>
 */
const Wrapper = forwardRef<HTMLDivElement, WrapperProps>(
  (
    {
      size = "full",
      padding = "md",
      center = true,
      section = false,
      as: Component = "div",
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const classes = [
      sizeClasses[size],
      paddingClasses[padding],
      center && "mx-auto",
      section && "section-spacing",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    );
  },
);

Wrapper.displayName = "Wrapper";

export default Wrapper;

/**
 * PageWrapper - Full page content wrapper with standard settings
 */
export function PageWrapper({
  children,
  className = "",
  ...props
}: Omit<WrapperProps, "size" | "padding" | "center">) {
  return (
    <Wrapper
      size="full"
      padding="md"
      center
      className={`w-full ${className}`}
      {...props}
    >
      {children}
    </Wrapper>
  );
}

/**
 * SectionWrapper - Section with vertical spacing and content width
 */
export function SectionWrapper({
  children,
  className = "",
  ...props
}: Omit<WrapperProps, "as" | "section">) {
  return (
    <Wrapper as="section" section className={className} {...props}>
      {children}
    </Wrapper>
  );
}

/**
 * NarrowWrapper - For text-heavy content that reads better narrow
 */
export function NarrowWrapper({
  children,
  className = "",
  ...props
}: Omit<WrapperProps, "size">) {
  return (
    <Wrapper size="md" className={`prose-wrapper ${className}`} {...props}>
      {children}
    </Wrapper>
  );
}
