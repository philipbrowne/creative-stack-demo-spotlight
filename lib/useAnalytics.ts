/**
 * Analytics Hook
 * Provides event tracking, page view tracking, and user property management
 * Works with Google Analytics when configured, no-op otherwise
 * Respects Do Not Track preference and batches events for performance
 */

"use client";

import { useCallback, useEffect, useRef } from "react";

// ============================================================================
// TYPES
// ============================================================================

/**
 * Common event properties that can be tracked with any event
 */
export interface EventProperties {
  [key: string]: string | number | boolean | undefined;
}

/**
 * User properties that can be set for the current user
 */
export interface UserProperties {
  [key: string]: string | number | boolean | undefined;
}

/**
 * Standard event names for type safety
 */
export type StandardEventName =
  | "page_view"
  | "click"
  | "form_submit"
  | "scroll"
  | "video_play"
  | "video_complete"
  | "file_download"
  | "share"
  | "search"
  | "sign_up"
  | "login"
  | "purchase"
  | "add_to_cart"
  | "remove_from_cart"
  | "begin_checkout"
  | "error";

/**
 * Event name can be a standard event or custom string
 */
export type EventName = StandardEventName | (string & {});

/**
 * Queued event for batching
 */
interface QueuedEvent {
  type: "event" | "page_view" | "user_properties";
  name?: string;
  properties?: EventProperties;
  path?: string;
  timestamp: number;
}

/**
 * Analytics hook return type
 */
export interface UseAnalyticsReturn {
  /**
   * Track a custom event with optional properties
   */
  trackEvent: (name: EventName, properties?: EventProperties) => void;

  /**
   * Track a page view
   */
  trackPageView: (path?: string) => void;

  /**
   * Set user properties for the current user
   */
  setUserProperties: (props: UserProperties) => void;

  /**
   * Check if analytics is enabled
   */
  isEnabled: boolean;

  /**
   * Check if Do Not Track is respected
   */
  isDNTEnabled: boolean;
}

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * Get the Google Analytics measurement ID from environment
 */
function getGAId(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return (
    process.env.NEXT_PUBLIC_GA_ID ||
    process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  );
}

/**
 * Check if the user has Do Not Track enabled
 */
function isDNTEnabled(): boolean {
  if (typeof window === "undefined") return false;
  const dnt =
    navigator.doNotTrack ||
    (window as Window & { doNotTrack?: string }).doNotTrack ||
    (navigator as Navigator & { msDoNotTrack?: string }).msDoNotTrack;
  return dnt === "1" || dnt === "yes";
}

/**
 * Check if analytics is available
 */
function isAnalyticsAvailable(): boolean {
  if (typeof window === "undefined") return false;
  return typeof window.gtag === "function";
}

// ============================================================================
// GTAG TYPE DECLARATION
// ============================================================================

declare global {
  interface Window {
    gtag?: (
      command: "config" | "event" | "set" | "js",
      targetId: string | Date,
      config?: Record<string, unknown>,
    ) => void;
    dataLayer?: unknown[];
  }
}

// ============================================================================
// BATCHING CONFIGURATION
// ============================================================================

const BATCH_INTERVAL_MS = 1000;
const MAX_BATCH_SIZE = 10;

// ============================================================================
// HOOK IMPLEMENTATION
// ============================================================================

/**
 * Analytics hook for tracking events, page views, and user properties
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { trackEvent, trackPageView } = useAnalytics();
 *
 *   useEffect(() => {
 *     trackPageView('/my-page');
 *   }, [trackPageView]);
 *
 *   const handleClick = () => {
 *     trackEvent('button_click', { button_id: 'cta' });
 *   };
 *
 *   return <button onClick={handleClick}>Click me</button>;
 * }
 * ```
 */
export function useAnalytics(): UseAnalyticsReturn {
  const queueRef = useRef<QueuedEvent[]>([]);
  const flushTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize these values immediately (not in useEffect) so they're available on first render
  // Use lazy initialization pattern for SSR safety
  const dntEnabledRef = useRef<boolean | null>(null);
  const gaIdRef = useRef<string | undefined | null>(null);

  // Lazy initialize refs on first access
  const getDNTEnabled = useCallback((): boolean => {
    if (dntEnabledRef.current === null) {
      dntEnabledRef.current = isDNTEnabled();
    }
    return dntEnabledRef.current;
  }, []);

  const getGAIdValue = useCallback((): string | undefined => {
    if (gaIdRef.current === null) {
      gaIdRef.current = getGAId();
    }
    return gaIdRef.current;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Flush any remaining events on unmount
      if (flushTimeoutRef.current) {
        clearTimeout(flushTimeoutRef.current);
        flushQueue();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Send a single event to Google Analytics
   */
  const sendToGA = useCallback(
    (event: QueuedEvent): void => {
      const gaId = getGAIdValue();
      if (!isAnalyticsAvailable() || !gaId) return;

      const gtag = window.gtag;
      if (!gtag) return;

      switch (event.type) {
        case "event":
          if (event.name) {
            gtag("event", event.name, {
              ...event.properties,
              send_to: gaId,
            });
          }
          break;

        case "page_view":
          gtag("event", "page_view", {
            page_path: event.path,
            send_to: gaId,
          });
          break;

        case "user_properties":
          gtag("set", "user_properties", event.properties || {});
          break;
      }
    },
    [getGAIdValue],
  );

  /**
   * Flush all queued events to Google Analytics
   */
  const flushQueue = useCallback((): void => {
    const events = queueRef.current;
    if (events.length === 0) return;

    // Clear the queue
    queueRef.current = [];

    // Send each event
    events.forEach(sendToGA);
  }, [sendToGA]);

  /**
   * Schedule a flush of the event queue
   */
  const scheduleFlush = useCallback((): void => {
    // If we've reached max batch size, flush immediately
    if (queueRef.current.length >= MAX_BATCH_SIZE) {
      if (flushTimeoutRef.current) {
        clearTimeout(flushTimeoutRef.current);
        flushTimeoutRef.current = null;
      }
      flushQueue();
      return;
    }

    // Otherwise, schedule a flush if not already scheduled
    if (flushTimeoutRef.current === null) {
      flushTimeoutRef.current = setTimeout(() => {
        flushTimeoutRef.current = null;
        flushQueue();
      }, BATCH_INTERVAL_MS);
    }
  }, [flushQueue]);

  /**
   * Add an event to the queue
   */
  const queueEvent = useCallback(
    (event: QueuedEvent): void => {
      // Skip if DNT is enabled
      if (getDNTEnabled()) return;

      // Skip if no GA ID configured
      if (!getGAIdValue()) return;

      queueRef.current.push(event);
      scheduleFlush();
    },
    [scheduleFlush, getDNTEnabled, getGAIdValue],
  );

  /**
   * Track a custom event
   */
  const trackEvent = useCallback(
    (name: EventName, properties?: EventProperties): void => {
      queueEvent({
        type: "event",
        name,
        properties,
        timestamp: Date.now(),
      });
    },
    [queueEvent],
  );

  /**
   * Track a page view
   */
  const trackPageView = useCallback(
    (path?: string): void => {
      const pagePath =
        path ||
        (typeof window !== "undefined" ? window.location.pathname : "/");

      queueEvent({
        type: "page_view",
        path: pagePath,
        timestamp: Date.now(),
      });
    },
    [queueEvent],
  );

  /**
   * Set user properties
   */
  const setUserProperties = useCallback(
    (props: UserProperties): void => {
      queueEvent({
        type: "user_properties",
        properties: props,
        timestamp: Date.now(),
      });
    },
    [queueEvent],
  );

  return {
    trackEvent,
    trackPageView,
    setUserProperties,
    isEnabled: Boolean(getGAIdValue()) && !getDNTEnabled(),
    isDNTEnabled: getDNTEnabled(),
  };
}

export default useAnalytics;
