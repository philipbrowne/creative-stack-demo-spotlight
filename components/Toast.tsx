"use client";

import { useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export default function Toast({
  message,
  isVisible,
  onClose,
  duration = 2000,
}: ToastProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  // Reduced motion: simple fade only
  if (prefersReducedMotion) {
    return isVisible ? (
      <div
        className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 rounded-full bg-[var(--primary)] px-5 py-3 font-medium text-zinc-950 shadow-lg shadow-[rgba(var(--primary-rgb),0.25)]">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 12.75 6 6 9-13.5"
            />
          </svg>
          <span>{message}</span>
        </div>
      </div>
    ) : null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <m.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-3 rounded-full bg-[var(--primary)] px-5 py-3 font-medium text-zinc-950 shadow-lg shadow-[rgba(var(--primary-rgb),0.25)]">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
            <span>{message}</span>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
