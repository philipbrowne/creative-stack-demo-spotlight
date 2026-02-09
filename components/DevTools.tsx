"use client";

import { useState, useEffect } from "react";

/**
 * DevTools Component
 * Shows development mode toggle and debugging information
 * Only visible in development environment
 */
export default function DevTools() {
  const [isDevMode, setIsDevMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check localStorage for dev mode preference
    const saved = localStorage.getItem("devMode");
    if (saved === "true") {
      setIsDevMode(true);
    }
  }, []);

  // Only show in development
  if (!mounted || process.env.NODE_ENV !== "development") {
    return null;
  }

  const toggleDevMode = () => {
    const newValue = !isDevMode;
    setIsDevMode(newValue);
    localStorage.setItem("devMode", String(newValue));

    // Add/remove data attribute for CSS debugging
    if (newValue) {
      document.documentElement.setAttribute("data-dev-mode", "true");
    } else {
      document.documentElement.removeAttribute("data-dev-mode");
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-[9999]">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-secondary text-content-secondary shadow-lg transition-all hover:bg-surface-tertiary hover:text-content"
        aria-label="Toggle dev tools"
      >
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
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="absolute bottom-12 left-0 w-64 rounded-lg border border-stroke-subtle bg-surface-secondary p-4 shadow-xl">
          <h3 className="mb-3 text-sm font-semibold text-content">Dev Tools</h3>

          {/* Dev Mode Toggle */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-content-secondary">Dev Mode</span>
            <button
              onClick={toggleDevMode}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                isDevMode ? "bg-emerald-500" : "bg-surface-tertiary"
              }`}
              role="switch"
              aria-checked={isDevMode}
            >
              <span
                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  isDevMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Debug Info */}
          {isDevMode && (
            <div className="mt-4 space-y-2 border-t border-stroke-subtle pt-4">
              <div className="flex justify-between text-xs">
                <span className="text-content-muted">Theme</span>
                <span className="font-mono text-content-secondary">
                  {document.documentElement.getAttribute("data-theme") ||
                    "gold"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-content-muted">Viewport</span>
                <span className="font-mono text-content-secondary">
                  {typeof window !== "undefined"
                    ? `${window.innerWidth}x${window.innerHeight}`
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-content-muted">Route</span>
                <span className="font-mono text-content-secondary truncate max-w-[120px]">
                  {typeof window !== "undefined"
                    ? window.location.pathname
                    : "/"}
                </span>
              </div>
            </div>
          )}

          {/* Grid Overlay Toggle */}
          {isDevMode && (
            <button
              onClick={() => {
                document.documentElement.classList.toggle("show-grid-overlay");
              }}
              className="mt-3 w-full rounded-md bg-surface-tertiary px-3 py-2 text-xs text-content-secondary transition-colors hover:bg-surface-secondary"
            >
              Toggle Grid Overlay
            </button>
          )}
        </div>
      )}
    </div>
  );
}
