/**
 * Performance Monitoring Utilities
 *
 * Provides utilities for measuring and reporting performance metrics:
 * - Component render time measurement
 * - Core Web Vitals reporting (LCP, FID, CLS)
 * - Page load performance tracking
 *
 * Features:
 * - Works in both browser and Node.js environments
 * - No-ops in production unless explicitly enabled
 * - Uses the Performance API where available
 */

// =============================================================================
// Types
// =============================================================================

export interface PerformanceConfig {
  /** Enable performance monitoring in production */
  enableInProduction?: boolean;
  /** Custom callback for handling metrics */
  onMetric?: (metric: PerformanceMetric) => void;
  /** Enable debug logging */
  debug?: boolean;
}

export interface PerformanceMetric {
  name: string;
  value: number;
  unit: "ms" | "score" | "count";
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export interface RenderMetric extends PerformanceMetric {
  componentName: string;
  renderCount?: number;
}

export interface WebVitalMetric extends PerformanceMetric {
  id: string;
  rating: "good" | "needs-improvement" | "poor";
}

export interface PageLoadMetric extends PerformanceMetric {
  url: string;
  ttfb?: number;
  domContentLoaded?: number;
  loadComplete?: number;
  resourceCount?: number;
}

// Web Vitals thresholds based on Google's recommendations
const WEB_VITALS_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 },
  FID: { good: 100, poor: 300 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
};

// =============================================================================
// Environment Detection
// =============================================================================

const isBrowser = typeof window !== "undefined";
const isProduction = process.env.NODE_ENV === "production";

/** Check if Performance API is available */
function hasPerformanceAPI(): boolean {
  return (
    isBrowser &&
    typeof performance !== "undefined" &&
    typeof performance.now === "function"
  );
}

/** Check if PerformanceObserver is available */
function hasPerformanceObserver(): boolean {
  return isBrowser && typeof PerformanceObserver !== "undefined";
}

// =============================================================================
// Global Configuration
// =============================================================================

let globalConfig: PerformanceConfig = {
  enableInProduction: false,
  debug: false,
};

/**
 * Configure performance monitoring globally
 */
export function configurePerformance(config: PerformanceConfig): void {
  globalConfig = { ...globalConfig, ...config };
}

/**
 * Check if performance monitoring is enabled
 */
export function isEnabled(): boolean {
  if (isProduction && !globalConfig.enableInProduction) {
    return false;
  }
  return true;
}

/**
 * Log debug message if debug mode is enabled
 */
function debugLog(message: string, data?: unknown): void {
  if (globalConfig.debug && !isProduction) {
    console.debug(`[Performance] ${message}`, data ?? "");
  }
}

/**
 * Report a metric via the configured callback
 */
function reportMetric(metric: PerformanceMetric): void {
  if (!isEnabled()) return;

  debugLog(`Metric: ${metric.name}`, metric);

  if (globalConfig.onMetric) {
    globalConfig.onMetric(metric);
  }
}

// =============================================================================
// measureRender - Component Render Time Measurement
// =============================================================================

interface MeasureRenderOptions {
  /** Component name for identification */
  componentName: string;
  /** Additional metadata to include */
  metadata?: Record<string, unknown>;
}

interface MeasureRenderResult {
  /** Duration of the render in milliseconds */
  duration: number;
  /** Start timestamp */
  startTime: number;
  /** End timestamp */
  endTime: number;
}

/**
 * Measure the execution time of a function (typically a render)
 *
 * @example
 * ```tsx
 * const result = measureRender({ componentName: 'MyComponent' }, () => {
 *   // render logic
 *   return <div>Content</div>;
 * });
 * ```
 */
export function measureRender<T>(
  options: MeasureRenderOptions,
  renderFn: () => T,
): { result: T; metrics: MeasureRenderResult } {
  if (!isEnabled()) {
    return {
      result: renderFn(),
      metrics: { duration: 0, startTime: 0, endTime: 0 },
    };
  }

  const startTime = hasPerformanceAPI() ? performance.now() : Date.now();
  const result = renderFn();
  const endTime = hasPerformanceAPI() ? performance.now() : Date.now();
  const duration = endTime - startTime;

  const metric: RenderMetric = {
    name: "render",
    componentName: options.componentName,
    value: duration,
    unit: "ms",
    timestamp: Date.now(),
    metadata: options.metadata,
  };

  reportMetric(metric);

  return {
    result,
    metrics: { duration, startTime, endTime },
  };
}

/**
 * Create a render measurement wrapper for repeated use
 */
export function createRenderMeasurer(componentName: string): {
  measure: <T>(
    renderFn: () => T,
    metadata?: Record<string, unknown>,
  ) => { result: T; duration: number };
  getRenderCount: () => number;
} {
  let renderCount = 0;

  return {
    measure<T>(renderFn: () => T, metadata?: Record<string, unknown>) {
      renderCount++;
      const { result, metrics } = measureRender(
        { componentName, metadata: { ...metadata, renderCount } },
        renderFn,
      );
      return { result, duration: metrics.duration };
    },
    getRenderCount() {
      return renderCount;
    },
  };
}

// =============================================================================
// reportWebVitals - Core Web Vitals Reporting
// =============================================================================

type WebVitalName = "LCP" | "FID" | "CLS" | "FCP" | "TTFB";

interface WebVitalEntry {
  name: WebVitalName;
  value: number;
  id: string;
}

type WebVitalsCallback = (metric: WebVitalMetric) => void;

/**
 * Get rating for a web vital metric
 */
function getVitalRating(
  name: WebVitalName,
  value: number,
): "good" | "needs-improvement" | "poor" {
  const thresholds = WEB_VITALS_THRESHOLDS[name];
  if (!thresholds) return "needs-improvement";

  if (value <= thresholds.good) return "good";
  if (value > thresholds.poor) return "poor";
  return "needs-improvement";
}

/**
 * Generate a unique ID for metrics
 */
function generateId(): string {
  return `v${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Report Core Web Vitals (LCP, FID, CLS, FCP, TTFB)
 *
 * @example
 * ```tsx
 * // In _app.tsx or layout
 * export function reportWebVitals(metric) {
 *   reportWebVitals((vitals) => {
 *     console.log(vitals);
 *     // Send to analytics
 *   });
 * }
 * ```
 */
export function reportWebVitals(callback?: WebVitalsCallback): () => void {
  if (!isEnabled()) {
    return () => {};
  }

  if (!hasPerformanceObserver()) {
    debugLog("PerformanceObserver not available");
    return () => {};
  }

  const observers: PerformanceObserver[] = [];

  const handleEntry = (entry: WebVitalEntry) => {
    const metric: WebVitalMetric = {
      name: entry.name,
      id: entry.id || generateId(),
      value: entry.value,
      unit: entry.name === "CLS" ? "score" : "ms",
      rating: getVitalRating(entry.name, entry.value),
      timestamp: Date.now(),
    };

    reportMetric(metric);
    callback?.(metric);
  };

  // Observe Largest Contentful Paint
  try {
    const lcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const lastEntry = entries[entries.length - 1] as PerformanceEntry & {
        startTime: number;
      };
      if (lastEntry) {
        handleEntry({
          name: "LCP",
          value: lastEntry.startTime,
          id: generateId(),
        });
      }
    });
    lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
    observers.push(lcpObserver);
  } catch {
    debugLog("LCP observer not supported");
  }

  // Observe First Input Delay
  try {
    const fidObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const firstEntry = entries[0] as PerformanceEntry & {
        processingStart: number;
        startTime: number;
      };
      if (firstEntry) {
        handleEntry({
          name: "FID",
          value: firstEntry.processingStart - firstEntry.startTime,
          id: generateId(),
        });
      }
    });
    fidObserver.observe({ type: "first-input", buffered: true });
    observers.push(fidObserver);
  } catch {
    debugLog("FID observer not supported");
  }

  // Observe Cumulative Layout Shift
  try {
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((entryList) => {
      for (const entry of entryList.getEntries()) {
        const layoutShift = entry as PerformanceEntry & {
          hadRecentInput: boolean;
          value: number;
        };
        if (!layoutShift.hadRecentInput) {
          clsValue += layoutShift.value;
        }
      }
      handleEntry({
        name: "CLS",
        value: clsValue,
        id: generateId(),
      });
    });
    clsObserver.observe({ type: "layout-shift", buffered: true });
    observers.push(clsObserver);
  } catch {
    debugLog("CLS observer not supported");
  }

  // Observe First Contentful Paint
  try {
    const fcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const fcpEntry = entries.find((e) => e.name === "first-contentful-paint");
      if (fcpEntry) {
        handleEntry({
          name: "FCP",
          value: fcpEntry.startTime,
          id: generateId(),
        });
      }
    });
    fcpObserver.observe({ type: "paint", buffered: true });
    observers.push(fcpObserver);
  } catch {
    debugLog("FCP observer not supported");
  }

  // Observe Time to First Byte (via navigation timing)
  try {
    const ttfbObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const navEntry = entries[0] as PerformanceNavigationTiming;
      if (navEntry) {
        handleEntry({
          name: "TTFB",
          value: navEntry.responseStart - navEntry.requestStart,
          id: generateId(),
        });
      }
    });
    ttfbObserver.observe({ type: "navigation", buffered: true });
    observers.push(ttfbObserver);
  } catch {
    debugLog("TTFB observer not supported");
  }

  // Return cleanup function
  return () => {
    observers.forEach((observer) => observer.disconnect());
  };
}

// =============================================================================
// trackPageLoad - Page Load Performance Tracking
// =============================================================================

interface TrackPageLoadOptions {
  /** Custom URL to report (defaults to window.location.href) */
  url?: string;
  /** Additional metadata */
  metadata?: Record<string, unknown>;
}

interface PageLoadResult {
  /** Time to First Byte */
  ttfb: number;
  /** DOM Content Loaded time */
  domContentLoaded: number;
  /** Full page load time */
  loadComplete: number;
  /** Number of resources loaded */
  resourceCount: number;
  /** Total resource size in bytes */
  totalResourceSize: number;
}

/**
 * Track page load performance metrics
 *
 * @example
 * ```tsx
 * useEffect(() => {
 *   trackPageLoad().then((metrics) => {
 *     console.log('Page loaded in', metrics.loadComplete, 'ms');
 *   });
 * }, []);
 * ```
 */
export async function trackPageLoad(
  options: TrackPageLoadOptions = {},
): Promise<PageLoadResult | null> {
  if (!isEnabled()) {
    return null;
  }

  if (!isBrowser) {
    debugLog("trackPageLoad: Not in browser environment");
    return null;
  }

  if (!hasPerformanceAPI()) {
    debugLog("trackPageLoad: Performance API not available");
    return null;
  }

  // Wait for page load if not already loaded
  if (document.readyState !== "complete") {
    await new Promise<void>((resolve) => {
      window.addEventListener("load", () => resolve(), { once: true });
    });
  }

  const navigation = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  const resources = performance.getEntriesByType(
    "resource",
  ) as PerformanceResourceTiming[];

  if (!navigation) {
    debugLog("trackPageLoad: No navigation timing available");
    return null;
  }

  const ttfb = navigation.responseStart - navigation.requestStart;
  const domContentLoaded =
    navigation.domContentLoadedEventEnd - navigation.startTime;
  const loadComplete = navigation.loadEventEnd - navigation.startTime;

  let totalResourceSize = 0;
  resources.forEach((resource) => {
    if (resource.transferSize) {
      totalResourceSize += resource.transferSize;
    }
  });

  const result: PageLoadResult = {
    ttfb,
    domContentLoaded,
    loadComplete,
    resourceCount: resources.length,
    totalResourceSize,
  };

  const metric: PageLoadMetric = {
    name: "pageLoad",
    url: options.url || window.location.href,
    value: loadComplete,
    unit: "ms",
    timestamp: Date.now(),
    ttfb,
    domContentLoaded,
    loadComplete,
    resourceCount: resources.length,
    metadata: {
      ...options.metadata,
      totalResourceSize,
    },
  };

  reportMetric(metric);

  return result;
}

/**
 * Mark a custom performance point
 */
export function mark(name: string): void {
  if (!isEnabled() || !hasPerformanceAPI()) return;
  performance.mark(name);
  debugLog(`Mark: ${name}`);
}

/**
 * Measure between two marks
 */
export function measure(
  name: string,
  startMark: string,
  endMark?: string,
): number | null {
  if (!isEnabled() || !hasPerformanceAPI()) return null;

  try {
    const measureName = `measure-${name}`;
    performance.measure(measureName, startMark, endMark);
    const entries = performance.getEntriesByName(measureName);
    const entry = entries[entries.length - 1];

    if (entry) {
      const metric: PerformanceMetric = {
        name,
        value: entry.duration,
        unit: "ms",
        timestamp: Date.now(),
      };
      reportMetric(metric);
      return entry.duration;
    }
  } catch (error) {
    debugLog(`Measure failed: ${name}`, error);
  }

  return null;
}

/**
 * Clear all performance marks and measures
 */
export function clearMarks(): void {
  if (!hasPerformanceAPI()) return;
  performance.clearMarks();
  performance.clearMeasures();
}

// =============================================================================
// Exports
// =============================================================================

const performanceUtils = {
  configurePerformance,
  isEnabled,
  measureRender,
  createRenderMeasurer,
  reportWebVitals,
  trackPageLoad,
  mark,
  measure,
  clearMarks,
};

export default performanceUtils;
