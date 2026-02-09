"use client";

import { Component, type ReactNode, type ErrorInfo } from "react";

export interface ErrorBoundaryProps {
  /**
   * Content to render when no error has occurred
   */
  children: ReactNode;
  /**
   * Optional fallback UI to display when an error occurs
   * If not provided, a default fallback will be shown
   */
  fallback?: ReactNode;
  /**
   * Optional callback called when an error is caught
   */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary - Catches JavaScript errors in child components
 *
 * Prevents the entire app from crashing when an error occurs in a child component.
 * Displays a fallback UI and optionally reports the error via callback.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <ErrorBoundary>
 *   <ComponentThatMightError />
 * </ErrorBoundary>
 *
 * // With custom fallback
 * <ErrorBoundary fallback={<p>Something went wrong</p>}>
 *   <ComponentThatMightError />
 * </ErrorBoundary>
 *
 * // With error callback
 * <ErrorBoundary onError={(error) => logError(error)}>
 *   <ComponentThatMightError />
 * </ErrorBoundary>
 *
 * // With ref for manual reset
 * const errorBoundaryRef = useRef<ErrorBoundary>(null);
 * <ErrorBoundary ref={errorBoundaryRef}>
 *   <ComponentThatMightError />
 * </ErrorBoundary>
 * // Later: errorBoundaryRef.current?.reset()
 * ```
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
  }

  /**
   * Reset the error boundary to its initial state
   * Allows recovery from errors and re-rendering of children
   */
  reset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return <DefaultFallback onRetry={this.reset} error={this.state.error} />;
    }

    return this.props.children;
  }
}

interface DefaultFallbackProps {
  onRetry: () => void;
  error: Error | null;
}

function DefaultFallback({ onRetry, error }: DefaultFallbackProps) {
  return (
    <div
      role="alert"
      className="flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-lg border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-red-800 dark:text-red-200">
          Something went wrong
        </h2>
        {error && (
          <p className="max-w-md text-sm text-red-600 dark:text-red-400">
            {error.message}
          </p>
        )}
      </div>
      <button
        onClick={onRetry}
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:bg-red-700 dark:hover:bg-red-600"
      >
        Try again
      </button>
    </div>
  );
}

export default ErrorBoundary;
