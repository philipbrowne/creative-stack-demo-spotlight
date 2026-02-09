/**
 * Animation Hooks Library
 * Custom React hooks for animation utilities
 * Ported from web-portfolio with enhancements
 */

"use client";

import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import {
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
} from "framer-motion";
import { throttle } from "./utils";

// ============================================================================
// PARALLAX HOOK
// ============================================================================

/**
 * Hook for parallax effect based on scroll position
 * Respects prefers-reduced-motion preference (reactive)
 * @param speed - Parallax speed multiplier (negative = opposite direction)
 * @param offset - Starting offset value
 */
export function useParallax(speed: number = 0.5, offset: number = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Memoize transform ranges to avoid recalculating on every render
  const transformRange = useMemo(
    () => (prefersReducedMotion ? [0, 0] : [offset, offset + speed * 100]),
    [prefersReducedMotion, offset, speed],
  );

  // Return static value when reduced motion is preferred
  const y = useTransform(scrollYProgress, [0, 1], transformRange);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  return { ref, y: smoothY, scrollProgress: scrollYProgress };
}

// ============================================================================
// HERO ZOOM OUT EFFECT
// ============================================================================

/**
 * Hook for hero image zoom out effect on scroll
 * Respects prefers-reduced-motion preference (reactive)
 * Image starts slightly zoomed and scales down as user scrolls
 */
export function useHeroZoom(
  initialScale: number = 1.1,
  finalScale: number = 1,
) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Memoize transform ranges to avoid recalculating on every render
  const scaleRange = useMemo(
    () => (prefersReducedMotion ? [1, 1] : [initialScale, finalScale]),
    [prefersReducedMotion, initialScale, finalScale],
  );
  const yRange = useMemo(
    () => (prefersReducedMotion ? [0, 0] : [0, 100]),
    [prefersReducedMotion],
  );

  // Return static values when reduced motion is preferred
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 1]);

  return { ref, scale, y, opacity, scrollProgress: scrollYProgress };
}

// ============================================================================
// SCROLL IN VIEW HOOK
// ============================================================================

/**
 * Hook for element visibility on scroll (for triggering animations)
 */
export function useScrollInView(options?: {
  threshold?: number;
  triggerOnce?: boolean;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: options?.triggerOnce ?? true,
    amount: options?.threshold ?? 0.3,
    margin: options?.rootMargin as `${number}px` | undefined,
  });

  return { ref, isInView };
}

// ============================================================================
// SCROLL RESIZE (NAV SHRINK)
// ============================================================================

/**
 * Hook for logo/nav resize on scroll
 * Uses throttling for performance optimization
 * @param threshold - Scroll threshold in pixels to trigger resize
 */
export function useScrollResize(threshold: number = 50) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    // Throttle scroll handler for performance (16ms = ~60fps)
    const throttledHandleScroll = throttle(handleScroll, 16);

    handleScroll();
    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledHandleScroll);
  }, [threshold]);

  return isScrolled;
}

// ============================================================================
// MAGNETIC BUTTON EFFECT
// ============================================================================

interface MagneticOptions {
  strength?: number;
  radius?: number;
  ease?: number;
}

/**
 * Hook for magnetic button effect - element follows cursor when nearby
 * Respects prefers-reduced-motion preference (reactive)
 * Uses throttled mousemove handler for performance
 */
export function useMagnetic(options: MagneticOptions = {}) {
  const { strength = 0.35, radius = 200, ease = 0.15 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Skip magnetic effect for reduced motion preference
    if (prefersReducedMotion) return;

    let animationId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

      if (distance < radius) {
        const power = (radius - distance) / radius;
        targetX = distanceX * strength * power;
        targetY = distanceY * strength * power;
      } else {
        targetX = 0;
        targetY = 0;
      }
    };

    // Throttle mousemove handler for performance (16ms = ~60fps)
    const throttledHandleMouseMove = throttle(handleMouseMove, 16);

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const animate = () => {
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      x.set(currentX);
      y.set(currentY);

      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", throttledHandleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", throttledHandleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [strength, radius, ease, x, y, prefersReducedMotion]);

  return { ref, x, y };
}

// ============================================================================
// RIPPLE EFFECT
// ============================================================================

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

/**
 * Hook for material design ripple effect on click
 */
export function useRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple: Ripple = {
      id: Date.now(),
      x,
      y,
      size,
    };

    setRipples((prev) => [...prev, newRipple]);

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  }, []);

  return { ripples, addRipple };
}

// ============================================================================
// TYPEWRITER EFFECT
// ============================================================================

interface UseTypewriterOptions {
  speed?: number;
  delay?: number;
  cursor?: boolean;
  loop?: boolean;
  pauseDuration?: number;
}

/**
 * Hook for typewriter text effect
 */
export function useTypewriter(
  text: string | string[],
  options: UseTypewriterOptions = {},
) {
  const {
    speed = 50,
    delay = 0,
    cursor = true,
    loop = false,
    pauseDuration = 2000,
  } = options;

  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const texts = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentText = texts[currentIndex];

    const startTyping = () => {
      setIsTyping(true);
      let charIndex = 0;

      const type = () => {
        if (charIndex <= currentText.length) {
          setDisplayText(currentText.slice(0, charIndex));
          charIndex++;
          timeout = setTimeout(type, speed);
        } else {
          setIsTyping(false);
          if (loop || currentIndex < texts.length - 1) {
            timeout = setTimeout(() => {
              let eraseIndex = currentText.length;
              const erase = () => {
                if (eraseIndex >= 0) {
                  setDisplayText(currentText.slice(0, eraseIndex));
                  eraseIndex--;
                  timeout = setTimeout(erase, speed / 2);
                } else {
                  setCurrentIndex((prev) => (prev + 1) % texts.length);
                }
              };
              erase();
            }, pauseDuration);
          }
        }
      };

      type();
    };

    timeout = setTimeout(startTyping, delay);

    return () => clearTimeout(timeout);
  }, [currentIndex, texts, speed, delay, loop, pauseDuration]);

  return {
    displayText,
    isTyping,
    cursorVisible: cursor,
  };
}

// ============================================================================
// MOUSE POSITION
// ============================================================================

/**
 * Hook to track mouse position relative to an element
 * Uses throttled mousemove handler for performance
 */
export function useMousePosition(ref?: React.RefObject<HTMLElement | null>) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);

  useEffect(() => {
    const element = ref?.current || document.body;

    const handleMouseMove = (e: MouseEvent) => {
      if (ref?.current) {
        const rect = ref.current.getBoundingClientRect();
        setPosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      } else {
        setPosition({ x: e.clientX, y: e.clientY });
      }
    };

    // Throttle mousemove handler for performance (16ms = ~60fps)
    const throttledHandleMouseMove = throttle(handleMouseMove, 16);

    const handleMouseEnter = () => setIsInside(true);
    const handleMouseLeave = () => setIsInside(false);

    element.addEventListener("mousemove", throttledHandleMouseMove);
    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", throttledHandleMouseMove);
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref]);

  return { position, isInside };
}

// ============================================================================
// REDUCED MOTION
// ============================================================================

/**
 * Hook to detect reduced motion preference
 */
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReducedMotion;
}

// ============================================================================
// STAGGERED ANIMATION
// ============================================================================

/**
 * Hook to manage staggered animation state for lists
 */
export function useStaggeredAnimation(
  itemCount: number,
  staggerDelay: number = 0.1,
) {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;

    const timeouts: NodeJS.Timeout[] = [];

    for (let i = 0; i < itemCount; i++) {
      const timeout = setTimeout(
        () => {
          setVisibleItems((prev) => new Set([...prev, i]));
        },
        i * staggerDelay * 1000,
      );
      timeouts.push(timeout);
    }

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [isInView, itemCount, staggerDelay]);

  const isItemVisible = (index: number) => visibleItems.has(index);

  return { ref, isInView, isItemVisible };
}

// ============================================================================
// SCROLL TRIGGER WITH THRESHOLDS
// ============================================================================

/**
 * Hook for scroll-triggered animations with custom thresholds
 */
export function useScrollTrigger(
  thresholds: number[] = [0, 0.25, 0.5, 0.75, 1],
) {
  const ref = useRef<HTMLDivElement>(null);
  const [visibility, setVisibility] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVisibility(entry.intersectionRatio);
        });
      },
      { threshold: thresholds },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [thresholds]);

  return { ref, visibility };
}

// ============================================================================
// COUNT UP
// ============================================================================

interface UseCountUpOptions {
  duration?: number;
  delay?: number;
  startOnView?: boolean;
  formatter?: (value: number) => string;
}

/**
 * Hook for animating number count up
 */
export function useCountUp(endValue: number, options: UseCountUpOptions = {}) {
  const { duration = 2000, delay = 0, startOnView = true, formatter } = options;
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (startOnView && !isInView) return;
    if (hasStarted) return;

    const timeout = setTimeout(() => {
      setHasStarted(true);
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out quad
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const currentValue = Math.round(endValue * easeProgress);

        setCount(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timeout);
  }, [endValue, duration, delay, startOnView, isInView, hasStarted]);

  const displayValue = formatter ? formatter(count) : count.toString();

  return { ref, count, displayValue };
}

// ============================================================================
// SECTION PROGRESS
// ============================================================================

/**
 * Hook for scroll progress within a section
 */
export function useSectionProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return { ref, progress: scrollYProgress };
}

// ============================================================================
// SMOOTH SCROLL
// ============================================================================

/**
 * Hook for smooth scroll to element
 */
export function useSmoothScroll() {
  const scrollTo = useCallback(
    (elementId: string, offset: number = 0, duration: number = 800) => {
      const element = document.getElementById(elementId);
      if (!element) return;

      const targetPosition =
        element.getBoundingClientRect().top + window.scrollY - offset;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease in out quad
        const easeProgress =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        window.scrollTo(0, startPosition + distance * easeProgress);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    },
    [],
  );

  const scrollToTop = useCallback((duration: number = 800) => {
    const startPosition = window.scrollY;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      window.scrollTo(0, startPosition * (1 - easeProgress));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  return { scrollTo, scrollToTop };
}
