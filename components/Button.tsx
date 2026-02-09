"use client";

import Link from "next/link";
import {
  forwardRef,
  type ReactNode,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
} from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant = "primary" | "outline" | "ghost" | "gradient";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  loading?: boolean;
  fullWidth?: boolean;
}

export interface ButtonAsButton
  extends
    ButtonBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> {
  href?: never;
  external?: never;
}

export interface ButtonAsLink
  extends
    ButtonBaseProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> {
  href: string;
  external?: boolean;
  type?: never;
  disabled?: never;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(
    {
      children,
      variant = "primary",
      size = "md",
      className = "",
      icon,
      iconPosition = "left",
      loading = false,
      fullWidth = false,
      href,
      external,
      ...props
    },
    ref,
  ) {
    const disabled = !href ? (props as ButtonAsButton).disabled : false;

    const baseStyles = `
      inline-flex items-center justify-center gap-2
      font-sans font-medium
      rounded-full
      transition-all duration-300 ease-out
      focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-surface
      disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
      active:scale-95
    `;

    const variantStyles: Record<ButtonVariant, string> = {
      primary: `
        bg-[var(--primary)] text-surface
        shadow-elevation-2
        hover:bg-[var(--primary-light)] hover:shadow-hover hover:scale-105
        active:bg-[var(--primary-dark)] active:shadow-active active:scale-95
      `,
      outline: `
        bg-transparent text-[var(--primary)]
        border-2 border-[var(--primary)]
        hover:bg-[var(--primary)] hover:text-surface hover:shadow-elevation-1 hover:scale-105
        active:bg-[var(--primary-dark)] active:border-[var(--primary-dark)] active:scale-95
      `,
      ghost: `
        bg-transparent text-[var(--text-secondary)]
        hover:bg-surface-secondary hover:text-content hover:shadow-elevation-1
        focus-visible:ring-white/50
        active:bg-surface-tertiary active:scale-95
      `,
      gradient: `
        text-surface animate-[gradient-shift_3s_ease-in-out_infinite]
        shadow-elevation-2
        hover:shadow-hover hover:scale-105
        active:shadow-active active:scale-95
        [background:linear-gradient(135deg,var(--primary)_0%,var(--primary-light)_50%,var(--primary)_100%)]
        [background-size:200%_200%]
      `,
    };

    const sizeStyles: Record<ButtonSize, string> = {
      sm: "px-4 py-2 text-sm min-h-[36px]",
      md: "px-6 py-2.5 text-sm min-h-[44px]",
      lg: "px-8 py-3 text-base min-h-[48px]",
      xl: "px-10 py-4 text-lg min-h-[56px]",
    };

    const iconSizeStyles: Record<ButtonSize, string> = {
      sm: "[&>svg]:h-4 [&>svg]:w-4",
      md: "[&>svg]:h-5 [&>svg]:w-5",
      lg: "[&>svg]:h-5 [&>svg]:w-5",
      xl: "[&>svg]:h-6 [&>svg]:w-6",
    };

    const combinedStyles = `
      ${baseStyles}
      ${variantStyles[variant]}
      ${sizeStyles[size]}
      ${iconSizeStyles[size]}
      ${fullWidth ? "w-full" : ""}
      ${className}
    `
      .trim()
      .replace(/\s+/g, " ");

    const content = (
      <>
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          icon && iconPosition === "left" && icon
        )}
        {children}
        {!loading && icon && iconPosition === "right" && icon}
      </>
    );

    if (href) {
      const isExternal =
        external || href.startsWith("http") || href.startsWith("mailto:");

      if (isExternal) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedStyles}
            {...(props as Omit<
              AnchorHTMLAttributes<HTMLAnchorElement>,
              keyof ButtonBaseProps
            >)}
          >
            {content}
          </a>
        );
      }

      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={combinedStyles}
          {...(props as Omit<
            AnchorHTMLAttributes<HTMLAnchorElement>,
            keyof ButtonBaseProps
          >)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={combinedStyles}
        disabled={disabled || loading}
        {...(props as Omit<ButtonAsButton, keyof ButtonBaseProps>)}
      >
        {content}
      </button>
    );
  },
);

// Named export for better tree-shaking
export { Button };
export default Button;

// Re-export ArrowIcon from Icons for backward compatibility
export { ArrowSvgIcon as ArrowIcon } from "@/components/Icons";
