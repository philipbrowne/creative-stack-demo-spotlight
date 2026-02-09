"use client";

import { useState, useEffect, type ReactNode } from "react";

interface ClientOnlyProps {
  /**
   * Content to render only on the client
   */
  children: ReactNode;
  /**
   * Optional fallback to show during SSR/hydration
   */
  fallback?: ReactNode;
}

/**
 * ClientOnly - Prevents hydration mismatches for client-only content
 *
 * Use this wrapper for content that:
 * - Depends on browser APIs (window, localStorage, etc.)
 * - Shows different content based on client state
 * - Uses dates/times that differ between server and client
 *
 * @example
 * ```tsx
 * // Browser-only content
 * <ClientOnly>
 *   <p>Window width: {window.innerWidth}px</p>
 * </ClientOnly>
 *
 * // With loading fallback
 * <ClientOnly fallback={<Skeleton />}>
 *   <UserPreferences />
 * </ClientOnly>
 *
 * // Date formatting (avoids timezone mismatches)
 * <ClientOnly fallback="Loading...">
 *   <p>Last updated: {new Date().toLocaleString()}</p>
 * </ClientOnly>
 * ```
 */
export function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

/**
 * Hook version for conditional rendering
 *
 * @example
 * ```tsx
 * function Component() {
 *   const isClient = useIsClient();
 *
 *   if (!isClient) {
 *     return <Skeleton />;
 *   }
 *
 *   return <ClientOnlyContent />;
 * }
 * ```
 */
export function useIsClient(): boolean {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}

export default ClientOnly;
