/**
 * Fetch with Retry Utility
 *
 * Provides a robust wrapper for async operations with automatic retry logic
 * and exponential backoff for handling transient failures.
 *
 * @module lib/fetch-with-retry
 */

/**
 * Options for configuring retry behavior.
 */
export interface FetchWithRetryOptions {
  /**
   * Maximum number of retry attempts.
   * @default 3
   */
  retries?: number;

  /**
   * Base delay between retries in milliseconds.
   * @default 1000
   */
  delay?: number;

  /**
   * Whether to use exponential backoff for delays.
   * When true, delay doubles with each retry attempt.
   * @default true
   */
  backoff?: boolean;
}

/**
 * Default options for fetchWithRetry.
 */
const DEFAULT_OPTIONS: Required<FetchWithRetryOptions> = {
  retries: 3,
  delay: 1000,
  backoff: true,
};

/**
 * Execute an async operation with automatic retry logic and exponential backoff.
 *
 * This utility wraps any async function and automatically retries on failure,
 * using exponential backoff between attempts to avoid overwhelming servers
 * during outages or rate limiting scenarios.
 *
 * @template T - The return type of the fetcher function
 * @param fetcher - An async function that performs the operation to retry
 * @param options - Configuration options for retry behavior
 * @returns A promise that resolves with the fetcher's result
 * @throws The last error encountered after all retries are exhausted
 *
 * @example
 * ```ts
 * // Basic usage with default options (3 retries, 1s delay, exponential backoff)
 * const data = await fetchWithRetry(() => fetch('/api/data').then(r => r.json()));
 *
 * // Custom retry configuration
 * const data = await fetchWithRetry(
 *   () => fetch('/api/data').then(r => r.json()),
 *   { retries: 5, delay: 500, backoff: true }
 * );
 *
 * // With a typed response
 * interface User { id: string; name: string; }
 * const user = await fetchWithRetry<User>(() => fetchUser(userId));
 * ```
 */
export async function fetchWithRetry<T>(
  fetcher: () => Promise<T>,
  options: FetchWithRetryOptions = {},
): Promise<T> {
  const { retries, delay, backoff } = { ...DEFAULT_OPTIONS, ...options };

  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetcher();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      // If this was the last attempt, don't wait - just throw
      if (attempt === retries) {
        break;
      }

      // Calculate delay with optional exponential backoff
      const waitTime = backoff ? delay * Math.pow(2, attempt) : delay;

      await sleep(waitTime);
    }
  }

  throw lastError;
}

/**
 * Internal sleep utility for retry delays.
 *
 * @param ms - Duration in milliseconds
 * @returns Promise that resolves after the duration
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
