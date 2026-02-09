import { type ReactNode } from "react";

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Use full container width */
  fullWidth?: boolean;
}

/**
 * Section component with standardized py-24 padding
 * Matches web-portfolio section spacing pattern
 */
export default function Section({
  children,
  className = "",
  id,
  fullWidth = false,
}: SectionProps) {
  return (
    <section id={id} className={`py-24 ${className}`}>
      {fullWidth ? (
        children
      ) : (
        <div className="container-content">{children}</div>
      )}
    </section>
  );
}
