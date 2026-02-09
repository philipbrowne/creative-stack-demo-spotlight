"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";
import { m, useMotionValue, useTransform, type PanInfo } from "framer-motion";

interface SwipeCardProps {
  children: ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  swipeThreshold?: number;
  className?: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  disabled?: boolean;
}

/**
 * SwipeCard Component
 * A card with swipe gesture support for mobile interactions
 */
export default function SwipeCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  swipeThreshold = 100,
  className = "",
  leftAction,
  rightAction,
  disabled = false,
}: SwipeCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);

  // Motion values for tracking drag position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform for visual feedback
  const rotateZ = useTransform(x, [-200, 0, 200], [-10, 0, 10]);
  const opacity = useTransform(
    x,
    [-200, -swipeThreshold, 0, swipeThreshold, 200],
    [0.5, 0.8, 1, 0.8, 0.5],
  );

  // Action reveal opacity based on swipe direction
  const leftActionOpacity = useTransform(
    x,
    [0, swipeThreshold / 2, swipeThreshold],
    [0, 0.5, 1],
  );
  const rightActionOpacity = useTransform(
    x,
    [-swipeThreshold, -swipeThreshold / 2, 0],
    [1, 0.5, 0],
  );

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleDragEnd = useCallback(
    (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      setIsDragging(false);

      const { offset, velocity } = info;
      const swipeVelocityThreshold = 500;

      // Horizontal swipes
      if (
        offset.x > swipeThreshold ||
        (offset.x > swipeThreshold / 2 && velocity.x > swipeVelocityThreshold)
      ) {
        onSwipeRight?.();
      } else if (
        offset.x < -swipeThreshold ||
        (offset.x < -swipeThreshold / 2 && velocity.x < -swipeVelocityThreshold)
      ) {
        onSwipeLeft?.();
      }

      // Vertical swipes
      if (
        offset.y < -swipeThreshold ||
        (offset.y < -swipeThreshold / 2 && velocity.y < -swipeVelocityThreshold)
      ) {
        onSwipeUp?.();
      } else if (
        offset.y > swipeThreshold ||
        (offset.y > swipeThreshold / 2 && velocity.y > swipeVelocityThreshold)
      ) {
        onSwipeDown?.();
      }
    },
    [onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown, swipeThreshold],
  );

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={constraintsRef} className="relative overflow-hidden">
      {/* Left action indicator (revealed on right swipe) */}
      {leftAction && (
        <m.div
          className="absolute inset-y-0 left-0 flex items-center justify-start pl-4"
          style={{ opacity: leftActionOpacity }}
        >
          {leftAction}
        </m.div>
      )}

      {/* Right action indicator (revealed on left swipe) */}
      {rightAction && (
        <m.div
          className="absolute inset-y-0 right-0 flex items-center justify-end pr-4"
          style={{ opacity: rightActionOpacity }}
        >
          {rightAction}
        </m.div>
      )}

      {/* Swipeable card content */}
      <m.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        style={{ x, y, rotateZ, opacity }}
        className={`touch-pan-y ${className} ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        whileTap={{ cursor: "grabbing" }}
      >
        {children}
      </m.div>
    </div>
  );
}

/**
 * SwipeCardStack - For Tinder-style card stacks
 */
interface SwipeCardStackProps {
  children: ReactNode[];
  onSwipeLeft?: (index: number) => void;
  onSwipeRight?: (index: number) => void;
  className?: string;
}

export function SwipeCardStack({
  children,
  onSwipeLeft,
  onSwipeRight,
  className = "",
}: SwipeCardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(
    null,
  );

  const handleSwipeLeft = useCallback(() => {
    setExitDirection("left");
    onSwipeLeft?.(currentIndex);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setExitDirection(null);
    }, 300);
  }, [currentIndex, onSwipeLeft]);

  const handleSwipeRight = useCallback(() => {
    setExitDirection("right");
    onSwipeRight?.(currentIndex);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setExitDirection(null);
    }, 300);
  }, [currentIndex, onSwipeRight]);

  const visibleCards = children.slice(currentIndex, currentIndex + 3);

  return (
    <div className={`relative ${className}`}>
      {visibleCards.map((child, index) => {
        const isTop = index === 0;
        const scale = 1 - index * 0.05;
        const yOffset = index * 8;

        return (
          <m.div
            key={currentIndex + index}
            className="absolute inset-0"
            initial={{ scale, y: yOffset }}
            animate={{
              scale: exitDirection && isTop ? 0.9 : scale,
              y: yOffset,
              x:
                exitDirection === "left" && isTop
                  ? -300
                  : exitDirection === "right" && isTop
                    ? 300
                    : 0,
              rotate:
                exitDirection === "left" && isTop
                  ? -20
                  : exitDirection === "right" && isTop
                    ? 20
                    : 0,
              opacity: exitDirection && isTop ? 0 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ zIndex: visibleCards.length - index }}
          >
            {isTop ? (
              <SwipeCard
                onSwipeLeft={handleSwipeLeft}
                onSwipeRight={handleSwipeRight}
                className="h-full w-full"
              >
                {child}
              </SwipeCard>
            ) : (
              <div className="pointer-events-none h-full w-full">{child}</div>
            )}
          </m.div>
        );
      })}
    </div>
  );
}
