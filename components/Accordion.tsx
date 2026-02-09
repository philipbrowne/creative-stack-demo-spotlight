"use client";

import { useState, type ReactNode } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  /** Unique identifier */
  id: string;
  /** Question or title */
  question: string;
  /** Answer or content */
  answer: string | ReactNode;
}

export interface AccordionProps {
  /** Array of accordion items */
  items: AccordionItem[];
  /** Allow multiple items open at once */
  allowMultiple?: boolean;
  /** Default open item(s) by id */
  defaultOpen?: string | string[];
  /** Additional CSS classes */
  className?: string;
  /** Variant style */
  variant?: "default" | "bordered" | "separated";
}

/**
 * Accordion - FAQ-style expandable sections
 * Uses CSS Grid for GPU-accelerated smooth expansion
 * Inspired by web-portfolio FAQ component
 */
export default function Accordion({
  items,
  allowMultiple = false,
  defaultOpen,
  className = "",
  variant = "default",
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(() => {
    if (!defaultOpen) return new Set();
    if (Array.isArray(defaultOpen)) return new Set(defaultOpen);
    return new Set([defaultOpen]);
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        if (!allowMultiple) {
          newSet.clear();
        }
        newSet.add(id);
      }
      return newSet;
    });
  };

  const variantStyles = {
    default: {
      wrapper: "divide-y divide-stroke-subtle",
      item: "",
    },
    bordered: {
      wrapper:
        "rounded-xl border border-stroke-subtle bg-surface-secondary/50 divide-y divide-stroke-subtle",
      item: "px-6",
    },
    separated: {
      wrapper: "space-y-3",
      item: "rounded-xl border border-stroke-subtle bg-surface-secondary/50 px-6",
    },
  };

  const styles = variantStyles[variant];

  return (
    <div className={`${styles.wrapper} ${className}`}>
      {items.map((item) => {
        const isOpen = openItems.has(item.id);

        return (
          <div key={item.id} className={styles.item}>
            {/* Trigger button */}
            <button
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between py-5 text-left transition-colors [@media(hover:hover)]:hover:text-[var(--primary)]"
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
            >
              <span className="pr-4 text-base font-medium text-content md:text-lg">
                {item.question}
              </span>
              <m.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 text-content-muted"
              >
                <ChevronDown className="h-5 w-5" />
              </m.span>
            </button>

            {/* Content - GPU-accelerated CSS Grid expansion */}
            <div
              id={`accordion-content-${item.id}`}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-5 text-sm leading-relaxed text-content-secondary md:text-base">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Single AccordionItem component for custom layouts
 */
export function AccordionSingle({
  question,
  answer,
  defaultOpen = false,
  className = "",
}: {
  question: string;
  answer: string | ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`border-b border-stroke-subtle ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5 text-left transition-colors [@media(hover:hover)]:hover:text-[var(--primary)]"
        aria-expanded={isOpen}
      >
        <span className="pr-4 text-base font-medium text-content md:text-lg">
          {question}
        </span>
        <m.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 text-content-muted"
        >
          <ChevronDown className="h-5 w-5" />
        </m.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-sm leading-relaxed text-content-secondary md:text-base">
              {answer}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Preset: Common FAQ items
 */
Accordion.FAQ = function FAQAccordion({
  items,
  className = "",
}: {
  items: AccordionItem[];
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-8 text-center">
        <p className="mb-2 font-mono text-sm uppercase tracking-widest text-[var(--primary)]">
          FAQ
        </p>
        <h2 className="font-serif text-3xl font-bold text-content md:text-4xl">
          Frequently Asked Questions
        </h2>
      </div>
      <Accordion items={items} variant="bordered" />
    </div>
  );
};
