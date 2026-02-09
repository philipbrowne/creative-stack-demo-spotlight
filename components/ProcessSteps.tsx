"use client";

import { useRef } from "react";
import { m, useInView } from "framer-motion";

export interface ProcessStep {
  /** Step number (e.g., "01", "02") */
  number: string;
  /** Step title */
  title: string;
  /** Step description */
  description: string;
  /** Optional icon */
  icon?: React.ReactNode;
}

export interface ProcessStepsProps {
  /** Array of steps to display */
  steps: ProcessStep[];
  /** Section title */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Layout variant */
  variant?: "vertical" | "horizontal";
  /** Additional CSS classes */
  className?: string;
}

/**
 * ProcessSteps - Numbered step-by-step layout
 * Inspired by web-portfolio "The Process" section
 * Features animated entry and connecting line between steps
 */
export default function ProcessSteps({
  steps,
  title,
  subtitle,
  variant = "vertical",
  className = "",
}: ProcessStepsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  if (variant === "horizontal") {
    return (
      <div ref={containerRef} className={className}>
        {/* Header */}
        {(title || subtitle) && (
          <div className="mb-12 text-center">
            {subtitle && (
              <p className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--primary)]">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="font-serif text-3xl font-bold text-content md:text-4xl">
                {title}
              </h2>
            )}
          </div>
        )}

        {/* Horizontal Steps */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <m.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="relative text-center"
            >
              {/* Connector line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="absolute left-[calc(50%+40px)] top-10 hidden h-px w-[calc(100%-80px)] border-t border-dashed border-[var(--primary)]/30 md:block" />
              )}

              {/* Step number circle */}
              <div
                className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full font-mono text-2xl font-bold"
                style={{
                  backgroundColor: "#111",
                  border: "2px solid var(--primary)",
                  color: "var(--primary)",
                  boxShadow: "0 0 20px rgba(var(--primary-rgb), 0.2)",
                }}
              >
                {step.icon || step.number}
              </div>

              {/* Content */}
              <h3 className="mb-2 text-lg font-bold text-content">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-content-muted">
                {step.description}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    );
  }

  // Vertical layout (default)
  return (
    <div ref={containerRef} className={className}>
      {/* Header */}
      {(title || subtitle) && (
        <div className="mb-12">
          {subtitle && (
            <p className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--primary)]">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="font-serif text-3xl font-bold text-content md:text-4xl">
              {title}
            </h2>
          )}
        </div>
      )}

      {/* Vertical Steps */}
      <div className="relative space-y-8 md:space-y-12">
        {/* Connecting line */}
        <div
          className="absolute left-[39px] top-8 hidden h-[calc(100%-64px)] border-l border-dashed md:block"
          style={{ borderColor: "rgba(var(--primary-rgb), 0.3)" }}
        />

        {steps.map((step, index) => (
          <m.div
            key={step.number}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="flex items-start gap-6"
          >
            {/* Step number circle */}
            <div
              className="relative z-10 flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full font-mono text-2xl font-bold"
              style={{
                backgroundColor: "#111",
                border: "2px solid var(--primary)",
                color: "var(--primary)",
                boxShadow: "0 0 20px rgba(var(--primary-rgb), 0.2)",
              }}
            >
              {step.icon || step.number}
            </div>

            {/* Content */}
            <div className="pt-2">
              <h3 className="mb-2 text-lg font-bold text-content md:text-xl">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-content-muted md:text-lg">
                {step.description}
              </p>
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
}

/**
 * Preset: Common 3-step process for services
 */
ProcessSteps.ServiceProcess = function ServiceProcess() {
  const steps: ProcessStep[] = [
    {
      number: "01",
      title: "Discovery Call",
      description:
        "We'll discuss your goals, current situation, and what you're looking to achieve. This helps me understand how I can best support you.",
    },
    {
      number: "02",
      title: "Custom Plan",
      description:
        "Based on our conversation, I'll create a personalized approach tailored to your specific needs and timeline.",
    },
    {
      number: "03",
      title: "Get Started",
      description:
        "Once we're aligned, we begin working together. You'll have my full support throughout our engagement.",
    },
  ];

  return (
    <ProcessSteps steps={steps} title="How It Works" subtitle="The Process" />
  );
};
