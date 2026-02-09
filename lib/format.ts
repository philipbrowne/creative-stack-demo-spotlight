/**
 * Format Utilities
 *
 * @description
 * Date, number, and string formatting functions for consistent display
 * across the application. All functions are locale-aware where applicable
 * and follow consistent patterns for ease of use.
 *
 * @module lib/format
 */

// =============================================================================
// Date Formatting
// =============================================================================

/**
 * Options for date formatting.
 *
 * @description
 * Configuration object for customizing date output format.
 * All options are optional and have sensible defaults.
 *
 * @example
 * ```ts
 * const options: DateFormatOptions = {
 *   includeYear: false,
 *   shortMonth: true,
 *   includeWeekday: true
 * };
 * formatDate("2024-01-15", options) // => "Monday, Jan 15"
 * ```
 */
export interface DateFormatOptions {
  /** Include the year in the output (default: true) */
  includeYear?: boolean;
  /** Include the weekday in the output (default: false) */
  includeWeekday?: boolean;
  /** Use short month format like "Jan" instead of "January" (default: false) */
  shortMonth?: boolean;
}

/**
 * Format a date string for display using locale-aware formatting.
 *
 * @description
 * Converts an ISO date string or any Date-parseable string into a
 * human-readable format using the Intl.DateTimeFormat API. Uses en-US
 * locale for consistent output across environments. Supports various
 * output formats through the options parameter.
 *
 * @param dateStr - ISO date string (e.g., "2024-01-15") or any string
 *                  that can be parsed by the Date constructor
 * @param options - Optional formatting configuration
 * @param options.includeYear - Whether to include the year (default: true)
 * @param options.includeWeekday - Whether to include the day name (default: false)
 * @param options.shortMonth - Whether to use abbreviated month (default: false)
 * @returns Formatted date string in en-US locale format
 *
 * @example
 * ```ts
 * // Default formatting
 * formatDate("2024-01-15") // => "January 15, 2024"
 *
 * // Short month format
 * formatDate("2024-01-15", { shortMonth: true }) // => "Jan 15, 2024"
 *
 * // Without year
 * formatDate("2024-01-15", { includeYear: false }) // => "January 15"
 *
 * // With weekday
 * formatDate("2024-01-15", { includeWeekday: true })
 * // => "Monday, January 15, 2024"
 *
 * // Combined options
 * formatDate("2024-01-15", { shortMonth: true, includeYear: false })
 * // => "Jan 15"
 * ```
 */
export function formatDate(
  dateStr: string,
  options: DateFormatOptions = {},
): string {
  const {
    includeYear = true,
    includeWeekday = false,
    shortMonth = false,
  } = options;
  const date = new Date(dateStr);

  const formatOptions: Intl.DateTimeFormatOptions = {
    month: shortMonth ? "short" : "long",
    day: "numeric",
  };

  if (includeYear) {
    formatOptions.year = "numeric";
  }

  if (includeWeekday) {
    formatOptions.weekday = "long";
  }

  return date.toLocaleDateString("en-US", formatOptions);
}

/**
 * Format a date range for multi-day events.
 *
 * @description
 * Intelligently formats a date range based on whether the start and end
 * dates are in the same month and/or year. Produces compact output when
 * possible (e.g., "Jan 15-17" for same-month ranges) and full dates when
 * necessary (e.g., spanning years). Useful for event listings, calendars,
 * and scheduling displays.
 *
 * @param startStr - Start date as an ISO string (e.g., "2024-01-15")
 * @param endStr - Optional end date as an ISO string. If omitted, returns
 *                 the formatted start date only.
 * @returns A formatted date range string optimized for readability:
 *          - Single date: "January 15, 2024"
 *          - Same month: "Jan 15-17, 2024"
 *          - Same year: "Jan 15 - Feb 2, 2024"
 *          - Different years: "December 30, 2023 - January 2, 2024"
 *
 * @example
 * ```ts
 * // Single date (no end date)
 * formatDateRange("2024-01-15") // => "January 15, 2024"
 *
 * // Same month - compact format
 * formatDateRange("2024-01-15", "2024-01-17") // => "Jan 15-17, 2024"
 *
 * // Same year, different months
 * formatDateRange("2024-01-15", "2024-02-02") // => "Jan 15 - Feb 2, 2024"
 *
 * // Different years - full format
 * formatDateRange("2023-12-30", "2024-01-02")
 * // => "December 30, 2023 - January 2, 2024"
 *
 * // Multi-day festival
 * formatDateRange("2024-07-10", "2024-07-14") // => "Jul 10-14, 2024"
 * ```
 */
export function formatDateRange(startStr: string, endStr?: string): string {
  const startDate = new Date(startStr);

  if (!endStr) {
    return formatDate(startStr);
  }

  const endDate = new Date(endStr);
  const sameYear = startDate.getFullYear() === endDate.getFullYear();
  const sameMonth = sameYear && startDate.getMonth() === endDate.getMonth();

  if (sameMonth) {
    // Same month: "Jan 15–17, 2024"
    return `${startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}–${endDate.getDate()}, ${endDate.getFullYear()}`;
  }

  if (sameYear) {
    // Same year: "Jan 15 – Feb 2, 2024"
    return `${startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${endDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${endDate.getFullYear()}`;
  }

  // Different years: "Dec 30, 2023 – Jan 2, 2024"
  return `${formatDate(startStr)} – ${formatDate(endStr)}`;
}

/**
 * Extract the year from a date string.
 *
 * @description
 * Parses a date string and returns the full four-digit year. Useful for
 * grouping events by year, displaying copyright years, or filtering
 * date-based content.
 *
 * @param dateStr - ISO date string (e.g., "2024-01-15") or any Date-parseable string
 * @returns The four-digit year as a number
 *
 * @example
 * ```ts
 * getYear("2024-01-15") // => 2024
 * getYear("2023-12-31") // => 2023
 *
 * // Group events by year
 * const eventsByYear = events.reduce((acc, event) => {
 *   const year = getYear(event.date);
 *   acc[year] = [...(acc[year] || []), event];
 *   return acc;
 * }, {});
 * ```
 */
export function getYear(dateStr: string): number {
  return new Date(dateStr).getFullYear();
}

/**
 * Check if a date is in the past.
 *
 * @description
 * Compares a date string against the current date/time to determine if
 * it has already passed. Useful for filtering past events, showing
 * "expired" labels, or conditionally rendering UI elements.
 *
 * Note: This comparison includes time, so a date today with an earlier
 * time will be considered "past".
 *
 * @param dateStr - ISO date string (e.g., "2024-01-15") or any Date-parseable string
 * @returns `true` if the date is before the current moment, `false` otherwise
 *
 * @example
 * ```ts
 * isPastDate("2020-01-01") // => true (definitely in the past)
 * isPastDate("2099-01-01") // => false (in the future)
 *
 * // Filter upcoming events
 * const upcomingEvents = events.filter(e => !isPastDate(e.date));
 *
 * // Conditional rendering
 * {isPastDate(event.date) ? (
 *   <span className="text-muted">Past event</span>
 * ) : (
 *   <span className="text-green-500">Upcoming</span>
 * )}
 * ```
 */
export function isPastDate(dateStr: string): boolean {
  return new Date(dateStr) < new Date();
}

/**
 * Get uppercase month abbreviation.
 *
 * @description
 * Extracts the three-letter month abbreviation from a date string and
 * returns it in uppercase. Commonly used for calendar displays, event
 * cards, or compact date representations.
 *
 * @param dateStr - ISO date string (e.g., "2024-01-15") or any Date-parseable string
 * @returns Uppercase 3-letter month abbreviation (e.g., "JAN", "FEB", "MAR")
 *
 * @example
 * ```ts
 * getMonthAbbr("2024-01-15") // => "JAN"
 * getMonthAbbr("2024-06-01") // => "JUN"
 * getMonthAbbr("2024-12-25") // => "DEC"
 *
 * // Calendar event card
 * <div className="event-date">
 *   <span className="month">{getMonthAbbr(event.date)}</span>
 *   <span className="day">{getDayPadded(event.date)}</span>
 * </div>
 * ```
 */
export function getMonthAbbr(dateStr: string): string {
  return new Date(dateStr)
    .toLocaleDateString("en-US", { month: "short" })
    .toUpperCase();
}

/**
 * Get zero-padded day of month.
 *
 * @description
 * Extracts the day of the month from a date string and returns it as a
 * two-digit string with leading zero if necessary. Useful for consistent
 * formatting in calendars, date pickers, and compact date displays.
 *
 * @param dateStr - ISO date string (e.g., "2024-01-15") or any Date-parseable string
 * @returns Two-digit day string, zero-padded (e.g., "01", "05", "15", "31")
 *
 * @example
 * ```ts
 * getDayPadded("2024-01-05") // => "05"
 * getDayPadded("2024-01-15") // => "15"
 * getDayPadded("2024-01-01") // => "01"
 *
 * // Compact date display
 * const compactDate = `${getMonthAbbr(date)}/${getDayPadded(date)}`;
 * // => "JAN/15"
 *
 * // Calendar grid
 * <div className="calendar-day">{getDayPadded(day)}</div>
 * ```
 */
export function getDayPadded(dateStr: string): string {
  return new Date(dateStr).getDate().toString().padStart(2, "0");
}

/**
 * Format a date for relative display (e.g., "2 days ago").
 *
 * @description
 * Converts a date string into a human-friendly relative time string
 * indicating how long ago the date was. Useful for blog posts, comments,
 * activity feeds, and any content where recency is important.
 *
 * The function uses progressive granularity:
 * - 0 days: "Today"
 * - 1 day: "Yesterday"
 * - 2-6 days: "X days ago"
 * - 7-29 days: "X weeks ago"
 * - 30-364 days: "X months ago"
 * - 365+ days: "X years ago"
 *
 * Note: This only handles past dates. Future dates will show negative
 * or incorrect values. For future dates, consider a separate function.
 *
 * @param dateStr - ISO date string (e.g., "2024-01-15") or any Date-parseable string
 * @returns A human-readable relative time string
 *
 * @example
 * ```ts
 * // Assuming today is January 17, 2024
 * formatRelativeDate("2024-01-17") // => "Today"
 * formatRelativeDate("2024-01-16") // => "Yesterday"
 * formatRelativeDate("2024-01-15") // => "2 days ago"
 * formatRelativeDate("2024-01-10") // => "1 weeks ago"
 * formatRelativeDate("2023-12-17") // => "1 months ago"
 * formatRelativeDate("2023-01-17") // => "1 years ago"
 *
 * // Blog post timestamp
 * <span className="text-muted">
 *   Posted {formatRelativeDate(post.publishedAt)}
 * </span>
 * ```
 */
export function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

// =============================================================================
// Number Formatting
// =============================================================================

/**
 * Format a number as currency.
 *
 * @description
 * Converts a numeric amount into a formatted currency string using the
 * Intl.NumberFormat API. Automatically adds the appropriate currency symbol,
 * thousand separators, and decimal places based on the currency code.
 *
 * Uses en-US locale formatting (e.g., $1,234.56) regardless of currency.
 * For locale-specific formatting, consider extending this function.
 *
 * @param amount - The numeric amount to format (can include decimals)
 * @param currency - ISO 4217 currency code (default: "USD"). Common codes:
 *                   USD, EUR, GBP, JPY, CAD, AUD, etc.
 * @returns Formatted currency string with symbol and proper separators
 *
 * @example
 * ```ts
 * // US Dollars (default)
 * formatCurrency(1234.56) // => "$1,234.56"
 * formatCurrency(1000000) // => "$1,000,000.00"
 *
 * // Other currencies
 * formatCurrency(1234.56, "EUR") // => "€1,234.56"
 * formatCurrency(1234.56, "GBP") // => "£1,234.56"
 * formatCurrency(1234, "JPY")    // => "¥1,234" (no decimals for JPY)
 *
 * // Negative amounts
 * formatCurrency(-50.00) // => "-$50.00"
 *
 * // In a pricing component
 * <span className="price">{formatCurrency(product.price)}</span>
 * ```
 */
export function formatCurrency(
  amount: number,
  currency: string = "USD",
): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * Format a number with thousand separators.
 *
 * @description
 * Converts a number into a human-readable string with proper thousand
 * separators using the Intl.NumberFormat API. Uses en-US locale format
 * (commas as thousand separators). Useful for displaying large numbers
 * like view counts, follower counts, or statistics.
 *
 * @param num - The number to format (integer or float)
 * @returns Formatted number string with thousand separators
 *
 * @example
 * ```ts
 * // Large integers
 * formatNumber(1234567) // => "1,234,567"
 * formatNumber(1000000) // => "1,000,000"
 *
 * // Smaller numbers (unchanged except decimals)
 * formatNumber(123)     // => "123"
 * formatNumber(1234)    // => "1,234"
 *
 * // Decimals are preserved
 * formatNumber(1234.567) // => "1,234.567"
 *
 * // Statistics display
 * <span>{formatNumber(video.views)} views</span>
 * <span>{formatNumber(user.followers)} followers</span>
 * ```
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

// =============================================================================
// String Formatting
// =============================================================================

/**
 * Truncate a string to a maximum length with ellipsis.
 *
 * @description
 * Shortens a string to fit within a maximum character limit, appending
 * an ellipsis ("...") if truncation occurs. The maxLength includes the
 * ellipsis characters, so the actual content length is maxLength - 3.
 *
 * If the string is already shorter than or equal to maxLength, it is
 * returned unchanged.
 *
 * @param str - The string to truncate
 * @param maxLength - Maximum total length including the ellipsis (must be >= 4
 *                    for any meaningful truncation)
 * @returns The original string if within limit, or truncated string with "..."
 *
 * @example
 * ```ts
 * // String exceeds limit - gets truncated
 * truncate("Hello World", 8)  // => "Hello..."
 * truncate("This is a long description", 20) // => "This is a long de..."
 *
 * // String within limit - unchanged
 * truncate("Hi", 8)           // => "Hi"
 * truncate("Hello", 5)        // => "Hello"
 *
 * // Edge cases
 * truncate("Hello", 6)        // => "Hello" (exactly at limit)
 * truncate("Hello", 4)        // => "H..." (minimum useful truncation)
 *
 * // Common use: Card descriptions
 * <p className="description">{truncate(post.excerpt, 150)}</p>
 *
 * // Table cells
 * <td>{truncate(user.email, 25)}</td>
 * ```
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + "...";
}

/**
 * Convert a string to title case.
 *
 * @description
 * Transforms a string so that the first letter of each word is capitalized
 * and the remaining letters are lowercase. Words are split by spaces.
 *
 * Note: This is a simple implementation that capitalizes every word.
 * It does not handle special cases like "iPhone", "McDonald's", or
 * articles/prepositions in titles (e.g., "The Lord of the Rings").
 *
 * @param str - The string to convert to title case
 * @returns String with each word capitalized
 *
 * @example
 * ```ts
 * // Basic usage
 * toTitleCase("hello world")           // => "Hello World"
 * toTitleCase("SHOUTING TEXT")         // => "Shouting Text"
 * toTitleCase("mixed CASE string")     // => "Mixed Case String"
 *
 * // Single word
 * toTitleCase("hello")                 // => "Hello"
 *
 * // Already title case (no change)
 * toTitleCase("Hello World")           // => "Hello World"
 *
 * // Display user input
 * const displayName = toTitleCase(user.name.toLowerCase());
 *
 * // Format category names
 * categories.map(cat => toTitleCase(cat.replace(/-/g, ' ')))
 * ```
 */
export function toTitleCase(str: string): string {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Convert a string to a URL-friendly slug.
 *
 * @description
 * Transforms a string into a URL-safe slug by:
 * 1. Converting to lowercase
 * 2. Trimming whitespace
 * 3. Removing special characters (keeping only alphanumeric, spaces, hyphens)
 * 4. Replacing spaces and underscores with hyphens
 * 5. Removing leading/trailing hyphens
 *
 * Useful for generating URL paths, file names, or unique identifiers
 * from user input or titles.
 *
 * @param str - The string to convert to a slug
 * @returns URL-friendly slug containing only lowercase letters, numbers, and hyphens
 *
 * @example
 * ```ts
 * // Basic usage
 * slugify("Hello World!")        // => "hello-world"
 * slugify("My Blog Post Title")  // => "my-blog-post-title"
 *
 * // Special characters removed
 * slugify("What's New? (2024)")  // => "whats-new-2024"
 * slugify("Price: $99.99!")      // => "price-9999"
 *
 * // Multiple spaces/hyphens collapsed
 * slugify("Too   Many   Spaces") // => "too-many-spaces"
 * slugify("already-has--dashes") // => "already-has-dashes"
 *
 * // Edge cases
 * slugify("  Trimmed  ")         // => "trimmed"
 * slugify("---test---")          // => "test"
 *
 * // Generate URL from title
 * const postUrl = `/blog/${slugify(post.title)}`;
 * // e.g., "/blog/my-awesome-blog-post"
 * ```
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
