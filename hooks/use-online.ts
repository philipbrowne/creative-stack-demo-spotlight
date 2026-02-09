"use client";

import { useState, useEffect, useCallback } from "react";

interface UseOnlineOptions {
  /**
   * Callback when going online
   */
  onOnline?: () => void;
  /**
   * Callback when going offline
   */
  onOffline?: () => void;
}

interface UseOnlineReturn {
  /**
   * Current online status
   */
  isOnline: boolean;
  /**
   * Whether we've gone offline since mounting
   */
  wasOffline: boolean;
  /**
   * Manually dismiss the offline notification
   */
  dismissOfflineNotice: () => void;
}

/**
 * Hook to track online/offline status with toast-ready state
 *
 * @example
 * ```tsx
 * function App() {
 *   const { isOnline, wasOffline, dismissOfflineNotice } = useOnline({
 *     onOffline: () => console.log('Lost connection'),
 *     onOnline: () => console.log('Back online'),
 *   });
 *
 *   return (
 *     <>
 *       {!isOnline && <OfflineToast />}
 *       {isOnline && wasOffline && (
 *         <ReconnectedToast onDismiss={dismissOfflineNotice} />
 *       )}
 *     </>
 *   );
 * }
 * ```
 */
export function useOnline(options: UseOnlineOptions = {}): UseOnlineReturn {
  const { onOnline, onOffline } = options;

  // Start with true to avoid hydration mismatch (SSR assumes online)
  const [isOnline, setIsOnline] = useState(true);
  const [wasOffline, setWasOffline] = useState(false);

  const dismissOfflineNotice = useCallback(() => {
    setWasOffline(false);
  }, []);

  useEffect(() => {
    // Update to actual browser state on mount
    if (typeof navigator !== "undefined") {
      setIsOnline(navigator.onLine);
    }

    const handleOnline = () => {
      setIsOnline(true);
      onOnline?.();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setWasOffline(true);
      onOffline?.();
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [onOnline, onOffline]);

  // Auto-dismiss reconnected notice after delay
  useEffect(() => {
    if (isOnline && wasOffline) {
      const timeout = setTimeout(() => {
        setWasOffline(false);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [isOnline, wasOffline]);

  return {
    isOnline,
    wasOffline,
    dismissOfflineNotice,
  };
}

export default useOnline;
