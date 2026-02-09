/**
 * Error Logging Utility
 *
 * Provides structured error logging with environment-aware behavior:
 * - Development: Full console logging with stack traces
 * - Production: Minimal logging, ready for external service integration
 */

type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogContext {
  component?: string;
  action?: string;
  userId?: string;
  [key: string]: unknown;
}

interface ErrorLogData {
  message: string;
  stack?: string;
  digest?: string;
  context?: LogContext;
  timestamp: string;
  level: LogLevel;
  environment: string;
}

const isDevelopment = process.env.NODE_ENV === "development";

/**
 * Format error for logging
 */
function formatError(error: unknown): { message: string; stack?: string } {
  if (error instanceof Error) {
    return {
      message: error.message,
      stack: error.stack,
    };
  }
  if (typeof error === "string") {
    return { message: error };
  }
  return { message: String(error) };
}

/**
 * Create a log entry with metadata
 */
function createLogEntry(
  level: LogLevel,
  message: string,
  context?: LogContext,
  error?: unknown,
): ErrorLogData {
  const entry: ErrorLogData = {
    message,
    timestamp: new Date().toISOString(),
    level,
    environment: process.env.NODE_ENV || "development",
    context,
  };

  if (error) {
    const formatted = formatError(error);
    entry.message = formatted.message;
    entry.stack = formatted.stack;
    if (error instanceof Error && "digest" in error) {
      entry.digest = (error as Error & { digest?: string }).digest;
    }
  }

  return entry;
}

/**
 * Send log to external service (placeholder for integration)
 * Replace with your preferred service: Sentry, LogRocket, etc.
 */
async function sendToExternalService(_entry: ErrorLogData): Promise<void> {
  // Integration point for external logging services
  // Examples:
  // - Sentry: Sentry.captureException(entry)
  // - LogRocket: LogRocket.captureException(entry)
  // - Custom API: await fetch('/api/log', { method: 'POST', body: JSON.stringify(entry) })

  if (isDevelopment) {
    // In development, we just use console
    return;
  }

  // Production: Add your external service integration here
  // Example with a custom endpoint:
  // try {
  //   await fetch('/api/logs', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(entry),
  //   });
  // } catch {
  //   // Silent fail for logging
  // }
}

/**
 * Main logger object
 */
export const logger = {
  /**
   * Log debug information (development only)
   */
  debug(message: string, context?: LogContext): void {
    if (!isDevelopment) return;
    console.debug(`[DEBUG] ${message}`, context || "");
  },

  /**
   * Log informational message
   */
  info(message: string, context?: LogContext): void {
    const entry = createLogEntry("info", message, context);
    if (isDevelopment) {
      console.info(`[INFO] ${message}`, context || "");
    }
    sendToExternalService(entry);
  },

  /**
   * Log warning message
   */
  warn(message: string, context?: LogContext): void {
    const entry = createLogEntry("warn", message, context);
    if (isDevelopment) {
      console.warn(`[WARN] ${message}`, context || "");
    }
    sendToExternalService(entry);
  },

  /**
   * Log error with full context
   */
  error(message: string, error?: unknown, context?: LogContext): void {
    const entry = createLogEntry("error", message, context, error);

    if (isDevelopment) {
      console.error(`[ERROR] ${message}`, error || "");
      if (context) {
        console.error("Context:", context);
      }
    }

    sendToExternalService(entry);
  },

  /**
   * Log a caught exception (convenience method)
   */
  exception(error: unknown, context?: LogContext): void {
    const formatted = formatError(error);
    this.error(formatted.message, error, context);
  },

  /**
   * Create a child logger with preset context
   */
  child(defaultContext: LogContext) {
    return {
      debug: (message: string, context?: LogContext) =>
        logger.debug(message, { ...defaultContext, ...context }),
      info: (message: string, context?: LogContext) =>
        logger.info(message, { ...defaultContext, ...context }),
      warn: (message: string, context?: LogContext) =>
        logger.warn(message, { ...defaultContext, ...context }),
      error: (message: string, error?: unknown, context?: LogContext) =>
        logger.error(message, error, { ...defaultContext, ...context }),
      exception: (error: unknown, context?: LogContext) =>
        logger.exception(error, { ...defaultContext, ...context }),
    };
  },
};

export default logger;
