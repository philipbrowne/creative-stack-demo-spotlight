"use client";

import { useState, useEffect, useRef } from "react";
import { m } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface CursorPosition {
  x: number;
  y: number;
}

/**
 * Custom Cursor Hook
 * Tracks mouse position and hover/click states for custom cursor effects
 * Uses requestAnimationFrame for smooth performance
 */
export function useCustomCursor() {
  const [position, setPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Use refs for RAF-based updates to avoid state updates on every frame
  const positionRef = useRef<CursorPosition>({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    // Skip if reduced motion is preferred
    if (prefersReducedMotion) return;

    // Only enable on devices with fine pointer (mouse)
    const hasMouse = window.matchMedia("(pointer: fine)").matches;
    if (!hasMouse) return;

    // RAF-based position update for smooth 60fps cursor movement
    const updatePosition = () => {
      setPosition({ ...positionRef.current });
      rafIdRef.current = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      // Schedule position update on next frame if not already scheduled
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Track hover state on interactive elements
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.hasAttribute("data-cursor-hover") ||
        target.closest("[data-cursor-hover]");
      setIsHovering(Boolean(isInteractive));
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mousemove", handleElementHover);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousemove", handleElementHover);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);

      // Cancel any pending RAF
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [prefersReducedMotion]);

  return { position, isHovering, isClicking, isVisible, prefersReducedMotion };
}

/**
 * Custom Cursor Component
 * Renders a custom cursor that follows mouse movement
 * with spring physics and interactive state changes
 * Respects prefers-reduced-motion preference
 */
export function CustomCursor() {
  const { position, isHovering, isClicking, isVisible, prefersReducedMotion } =
    useCustomCursor();

  // Don't render on touch devices
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  useEffect(() => {
    setIsTouchDevice(!window.matchMedia("(pointer: fine)").matches);
  }, []);

  // Don't render if touch device or reduced motion preferred
  if (isTouchDevice || prefersReducedMotion) return null;

  const size = isHovering ? 40 : isClicking ? 6 : 8;
  const offset = size / 2;

  return (
    <m.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full mix-blend-difference"
      animate={{
        x: position.x - offset,
        y: position.y - offset,
        width: size,
        height: size,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isHovering
          ? "rgba(var(--primary-rgb), 0.3)"
          : "rgba(var(--primary-rgb), 0.8)",
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    />
  );
}

export default CustomCursor;
