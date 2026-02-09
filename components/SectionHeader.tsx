export type SectionHeaderAlign = "left" | "center" | "right";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: SectionHeaderAlign;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const accentAlignmentClasses = {
    left: "mr-auto",
    center: "mx-auto",
    right: "ml-auto",
  };

  return (
    <header className={`mb-12 ${alignmentClasses[align]} ${className}`}>
      {/* Primary accent line */}
      <div
        className={`mb-4 h-1 w-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] ${accentAlignmentClasses[align]}`}
        aria-hidden="true"
      />

      {/* Title */}
      <h2
        className="font-serif text-3xl font-bold tracking-tight text-content md:text-4xl lg:text-5xl"
        style={{ textWrap: "balance" }}
      >
        {title}
      </h2>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="mt-4 max-w-2xl font-sans text-lg text-content-secondary md:text-xl">
          {align === "center" && (
            <span className="mx-auto block">{subtitle}</span>
          )}
          {align !== "center" && subtitle}
        </p>
      )}
    </header>
  );
}
