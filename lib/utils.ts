/**
 * Core Utility Functions
 *
 * This module provides utility functions used throughout the application.
 * Date formatting utilities have been moved to lib/format.ts
 *
 * @module lib/utils
 */

import { clsx, type ClassValue } from "clsx";

// Re-export date formatting functions for backward compatibility
export {
  formatDate,
  formatDateRange,
  getYear,
  isPastDate,
  getMonthAbbr,
  getDayPadded,
  formatRelativeDate,
  formatCurrency,
  formatNumber,
  truncate,
  toTitleCase,
  slugify,
} from "./format";

/**
 * Combine class names with clsx for conditional classes.
 *
 * @description
 * A utility function that merges multiple class name inputs into a single
 * string. Supports strings, arrays, objects with boolean values, and
 * automatically filters out falsy values. This is particularly useful
 * for conditionally applying Tailwind CSS classes.
 *
 * @param inputs - Class values to combine. Can be strings, arrays, objects
 *                 with boolean values, or any falsy value (which will be ignored)
 * @returns Combined class string with duplicate-free, space-separated class names
 *
 * @example
 * ```ts
 * // Basic usage with strings
 * cn("px-4", "py-2") // => "px-4 py-2"
 *
 * // Conditional classes with boolean
 * cn("base", isActive && "active", { "bg-red-500": hasError })
 * // => "base active bg-red-500" (if isActive and hasError are true)
 *
 * // With arrays
 * cn(["flex", "items-center"], "gap-2") // => "flex items-center gap-2"
 *
 * // Falsy values are ignored
 * cn("btn", null, undefined, false && "hidden") // => "btn"
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Generate a random ID string.
 *
 * @description
 * Creates a unique identifier string by combining an optional prefix with
 * a random alphanumeric suffix. Uses Math.random() converted to base-36
 * for the random portion. Useful for generating unique keys for React
 * components, form fields, or DOM elements.
 *
 * Note: This is NOT cryptographically secure. For security-sensitive IDs,
 * use crypto.randomUUID() or a proper UUID library.
 *
 * @param prefix - Optional prefix for the ID (default: "id")
 * @returns A string in the format "{prefix}_{randomChars}" where randomChars
 *          is an 8-character alphanumeric string
 *
 * @example
 * ```ts
 * // Default prefix
 * generateId() // => "id_a1b2c3d4"
 *
 * // Custom prefix for specific use cases
 * generateId("modal") // => "modal_x7y8z9w0"
 * generateId("input") // => "input_k2l3m4n5"
 *
 * // Use in React components
 * const fieldId = generateId("field");
 * <label htmlFor={fieldId}>Name</label>
 * <input id={fieldId} />
 * ```
 */
export function generateId(prefix: string = "id"): string {
  return `${prefix}_${Math.random().toString(36).substring(2, 10)}`;
}

/**
 * Debounce a function call.
 *
 * @description
 * Creates a debounced version of a function that delays invoking the function
 * until after the specified delay has elapsed since the last time the debounced
 * function was invoked. Useful for rate-limiting expensive operations like API
 * calls, search input handlers, or window resize handlers.
 *
 * The function will only execute after the user stops calling it for the
 * specified delay period. Each call resets the timer.
 *
 * @template T - The type of the function to debounce
 * @param fn - The function to debounce. Can accept any number of arguments.
 * @param delay - The number of milliseconds to delay execution
 * @returns A new debounced function that accepts the same arguments as the
 *          original function but delays execution
 *
 * @example
 * ```ts
 * // Search input - only search after user stops typing for 300ms
 * const debouncedSearch = debounce((query: string) => {
 *   fetch(`/api/search?q=${query}`);
 * }, 300);
 *
 * input.addEventListener('input', (e) => {
 *   debouncedSearch(e.target.value);
 * });
 *
 * // Window resize handler
 * const debouncedResize = debounce(() => {
 *   recalculateLayout();
 * }, 150);
 *
 * window.addEventListener('resize', debouncedResize);
 * ```
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Throttle a function call.
 *
 * @description
 * Creates a throttled version of a function that only invokes the function
 * at most once per specified time period. Unlike debounce, throttle guarantees
 * the function executes at regular intervals during continuous invocations.
 *
 * The first call executes immediately, then subsequent calls are ignored
 * until the time limit has passed. This is ideal for scroll handlers,
 * mouse move events, or any high-frequency event where you want consistent
 * execution intervals.
 *
 * @template T - The type of the function to throttle
 * @param fn - The function to throttle. Can accept any number of arguments.
 * @param limit - The minimum time in milliseconds between function executions
 * @returns A new throttled function that accepts the same arguments as the
 *          original function but limits execution frequency
 *
 * @example
 * ```ts
 * // Scroll handler - execute at most once every 100ms
 * const throttledScroll = throttle(() => {
 *   updateScrollPosition(window.scrollY);
 * }, 100);
 *
 * window.addEventListener('scroll', throttledScroll);
 *
 * // Mouse move tracking
 * const throttledMouseMove = throttle((x: number, y: number) => {
 *   updateCursorPosition(x, y);
 * }, 16); // ~60fps
 *
 * document.addEventListener('mousemove', (e) => {
 *   throttledMouseMove(e.clientX, e.clientY);
 * });
 *
 * // API polling prevention
 * const throttledFetch = throttle(() => {
 *   refreshData();
 * }, 5000); // Max once per 5 seconds
 * ```
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function throttle<T extends (...args: any[]) => void>(
  fn: T,
  limit: number,
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Check if code is running on the client side.
 *
 * @description
 * Determines whether the current execution context is a browser environment
 * by checking for the presence of the `window` object. Useful for guarding
 * browser-only code in Next.js or other SSR frameworks.
 *
 * @returns `true` if running in a browser environment, `false` if on server
 *
 * @example
 * ```ts
 * // Guard browser-only code
 * if (isClient()) {
 *   window.localStorage.setItem('key', 'value');
 * }
 *
 * // Conditional hook usage
 * const [width, setWidth] = useState(isClient() ? window.innerWidth : 0);
 * ```
 */
export function isClient(): boolean {
  return typeof window !== "undefined";
}

/**
 * Check if code is running on the server side.
 *
 * @description
 * Determines whether the current execution context is a server environment
 * (Node.js, edge runtime, etc.) by checking for the absence of the `window`
 * object. Useful for conditionally executing server-only code.
 *
 * @returns `true` if running in a server environment, `false` if in browser
 *
 * @example
 * ```ts
 * // Server-only operations
 * if (isServer()) {
 *   // Access environment variables or perform server-side operations
 *   const apiKey = process.env.SECRET_API_KEY;
 * }
 *
 * // Conditional rendering logic
 * const data = isServer() ? await fetchFromDB() : null;
 * ```
 */
export function isServer(): boolean {
  return typeof window === "undefined";
}

/**
 * Safely parse JSON with a fallback value.
 *
 * @description
 * Attempts to parse a JSON string and returns the parsed value if successful,
 * or a fallback value if parsing fails. This prevents uncaught exceptions from
 * malformed JSON strings and provides type-safe default values.
 *
 * Note: This function does NOT validate that the parsed JSON matches the
 * expected type T. Use runtime validation (e.g., Zod) for untrusted data.
 *
 * @template T - The expected type of the parsed JSON value
 * @param json - The JSON string to parse
 * @param fallback - The value to return if parsing fails
 * @returns The parsed JSON value cast to type T, or the fallback value
 *
 * @example
 * ```ts
 * // Parsing valid JSON
 * safeJsonParse('{"name":"John","age":30}', {}) // => { name: "John", age: 30 }
 *
 * // Parsing invalid JSON returns fallback
 * safeJsonParse('invalid json', {}) // => {}
 * safeJsonParse(undefined as any, []) // => []
 *
 * // With typed fallback
 * interface User { id: number; name: string }
 * const defaultUser: User = { id: 0, name: 'Guest' };
 * const user = safeJsonParse<User>(localStorage.getItem('user') || '', defaultUser);
 *
 * // Reading from localStorage
 * const settings = safeJsonParse(localStorage.getItem('settings') || '', {
 *   theme: 'light',
 *   notifications: true
 * });
 * ```
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * Sleep for a specified duration.
 *
 * @description
 * Returns a promise that resolves after the specified number of milliseconds.
 * Useful for adding delays in async functions, implementing retry logic with
 * backoff, or creating artificial pauses for animations and transitions.
 *
 * @param ms - Duration to sleep in milliseconds (1000ms = 1 second)
 * @returns A Promise that resolves with `void` after the specified duration
 *
 * @example
 * ```ts
 * // Simple delay
 * await sleep(1000); // Wait 1 second
 * console.log('1 second has passed');
 *
 * // Retry with delay
 * async function fetchWithRetry(url: string, attempts = 3) {
 *   for (let i = 0; i < attempts; i++) {
 *     try {
 *       return await fetch(url);
 *     } catch (error) {
 *       if (i < attempts - 1) await sleep(1000 * (i + 1));
 *     }
 *   }
 * }
 *
 * // Staggered animations
 * for (const element of elements) {
 *   element.classList.add('visible');
 *   await sleep(100);
 * }
 * ```
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Clamp a number between min and max values.
 *
 * @description
 * Constrains a number to be within a specified range. If the value is less
 * than the minimum, returns the minimum. If greater than the maximum, returns
 * the maximum. Otherwise, returns the value unchanged. Commonly used for
 * UI interactions, animations, and input validation.
 *
 * @param value - The number to clamp
 * @param min - The minimum allowed value (inclusive)
 * @param max - The maximum allowed value (inclusive)
 * @returns The clamped value, guaranteed to be between min and max
 *
 * @example
 * ```ts
 * // Basic clamping
 * clamp(150, 0, 100) // => 100 (exceeds max)
 * clamp(-10, 0, 100) // => 0 (below min)
 * clamp(50, 0, 100)  // => 50 (within range)
 *
 * // Scroll position
 * const scrollTop = clamp(window.scrollY, 0, maxScroll);
 *
 * // Opacity values
 * const opacity = clamp(progress, 0, 1);
 *
 * // Pagination
 * const page = clamp(requestedPage, 1, totalPages);
 *
 * // Audio volume
 * const volume = clamp(newVolume, 0, 100);
 * ```
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculate years active from a start year.
 *
 * @description
 * Calculates the number of years between a given start year and the current year.
 * Useful for displaying career duration, experience, or years since founding.
 *
 * @param startYear - The year to calculate from (e.g., 2015)
 * @returns The number of years since the start year
 *
 * @example
 * ```ts
 * // Career duration
 * const yearsActive = calculateYearsActive(2015); // 11 (if current year is 2026)
 *
 * // Years of experience
 * const experience = calculateYearsActive(about.careerStart);
 * ```
 */
export function calculateYearsActive(startYear: number): number {
  const currentYear = new Date().getFullYear();
  return currentYear - startYear;
}
