"use client";

import { useRef } from "react";
import { m, useInView } from "framer-motion";
import { PortableText, type PortableTextBlock } from "@portabletext/react";

interface AnimatedBioProps {
  /** PortableText content blocks */
  content: PortableTextBlock[];
  /** Additional CSS classes for the container */
  className?: string;
}

/**
 * AnimatedBio Component
 *
 * Wraps PortableText content with fade-in-up stagger animation.
 * Each paragraph animates in sequence as it enters the viewport.
 */
export default function AnimatedBio({
  content,
  className = "",
}: AnimatedBioProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <m.div
      ref={containerRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
          },
        },
      }}
      className={`prose prose-invert max-w-3xl space-y-6 text-content-secondary leading-relaxed prose-p:text-content-secondary prose-headings:text-content prose-a:text-[var(--primary)] prose-strong:text-content ${className}`}
    >
      <PortableText
        value={content}
        components={{
          block: {
            normal: ({ children }) => (
              <m.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: "easeOut" },
                  },
                }}
                className="text-content-secondary leading-relaxed"
              >
                {children}
              </m.p>
            ),
          },
        }}
      />
    </m.div>
  );
}

/**
 * AnimatedParagraph - Standalone animated paragraph
 * Use for custom text that isn't from PortableText
 */
export function AnimatedParagraph({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <m.p
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </m.p>
  );
}
