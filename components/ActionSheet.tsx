"use client";

import {
  useEffect,
  useRef,
  useCallback,
  useState,
  type ReactNode,
} from "react";
import { m, AnimatePresence, type Variants } from "framer-motion";
// X icon available if needed for close buttons

const overlayVariants: Variants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
};

const sheetVariants: Variants = {
  closed: {
    y: "100%",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
  open: {
    y: 0,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
};

export interface ActionSheetOption {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

interface ActionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  options: ActionSheetOption[];
  cancelLabel?: string;
  showCancel?: boolean;
}

/**
 * ActionSheet Component
 * iOS-style action sheet for mobile menus and confirmations
 */
export default function ActionSheet({
  isOpen,
  onClose,
  title,
  message,
  options,
  cancelLabel = "Cancel",
  showCancel = true,
}: ActionSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  // Handle backdrop click
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose],
  );

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      // Focus first option when opened
      setTimeout(() => firstFocusableRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = sheetRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[
        focusableElements.length - 1
      ] as HTMLElement;

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleTabKey);
    return () => document.removeEventListener("keydown", handleTabKey);
  }, [isOpen]);

  const handleOptionClick = useCallback(
    (option: ActionSheetOption) => {
      if (option.disabled) return;
      option.onClick();
      onClose();
    },
    [onClose],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <m.div
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
            onClick={handleBackdropClick}
            aria-hidden="true"
          />

          {/* Action Sheet */}
          <m.div
            ref={sheetRef}
            variants={sheetVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-x-0 bottom-0 z-[9999] px-2"
            style={{
              paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={title || "Action sheet"}
          >
            {/* Main action group */}
            <div className="overflow-hidden rounded-2xl bg-surface-secondary/95 backdrop-blur-xl">
              {/* Header */}
              {(title || message) && (
                <div className="border-b border-stroke-subtle px-4 py-3 text-center">
                  {title && (
                    <h2 className="text-sm font-semibold text-content-secondary">
                      {title}
                    </h2>
                  )}
                  {message && (
                    <p className="mt-1 text-xs text-content-muted">{message}</p>
                  )}
                </div>
              )}

              {/* Options */}
              <div className="divide-y divide-stroke-subtle">
                {options.map((option, index) => (
                  <button
                    key={index}
                    ref={index === 0 ? firstFocusableRef : undefined}
                    onClick={() => handleOptionClick(option)}
                    disabled={option.disabled}
                    className={`flex min-h-[56px] w-full items-center justify-center gap-3 px-4 py-4 text-lg font-medium transition-colors ${
                      option.destructive
                        ? "text-red-500 hover:bg-red-500/10"
                        : "text-[var(--primary)] hover:bg-surface-tertiary"
                    } ${option.disabled ? "cursor-not-allowed opacity-40" : ""}`}
                  >
                    {option.icon && (
                      <span className="flex h-6 w-6 items-center justify-center">
                        {option.icon}
                      </span>
                    )}
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cancel button - separate group */}
            {showCancel && (
              <button
                onClick={onClose}
                className="mt-2 flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-surface-secondary px-4 py-4 text-lg font-semibold text-content transition-colors hover:bg-surface-tertiary"
              >
                {cancelLabel}
              </button>
            )}
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Hook for easy ActionSheet usage
 */
export function useActionSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<
    Omit<ActionSheetProps, "isOpen" | "onClose">
  >({
    options: [],
  });

  const open = useCallback(
    (newConfig: Omit<ActionSheetProps, "isOpen" | "onClose">) => {
      setConfig(newConfig);
      setIsOpen(true);
    },
    [],
  );

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    open,
    close,
    ActionSheet: <ActionSheet isOpen={isOpen} onClose={close} {...config} />,
  };
}
