/**
 * Animation Utility Library
 * A comprehensive collection of micro-interactions and animations
 * Built for React/Next.js with Framer Motion
 */

import type { Variants, Transition, TargetAndTransition } from "framer-motion";

// ============================================================================
// CONFIGURATION & TYPES
// ============================================================================

export interface StaggerConfig {
  staggerChildren?: number;
  delayChildren?: number;
  staggerDirection?: 1 | -1;
}

export interface SpringConfig {
  type: "spring";
  stiffness: number;
  damping: number;
  mass?: number;
}

export interface TweenConfig {
  type: "tween";
  duration: number;
  ease: string | number[];
}

// ============================================================================
// EASING PRESETS
// ============================================================================

export const easings = {
  // Smooth, natural easings
  smooth: [0.4, 0, 0.2, 1],
  smoothOut: [0, 0, 0.2, 1],
  smoothIn: [0.4, 0, 1, 1],

  // Snappy, responsive easings
  snappy: [0.16, 1, 0.3, 1],
  snappyOut: [0.22, 1, 0.36, 1],

  // Elastic, bouncy easings
  elastic: [0.68, -0.55, 0.265, 1.55],
  bounce: [0.175, 0.885, 0.32, 1.275],

  // Sharp, precise easings
  sharp: [0.4, 0, 0.6, 1],
  linear: [0, 0, 1, 1],

  // Dramatic easings
  dramatic: [0.6, 0.05, 0.01, 0.9],
  anticipate: [0.68, -0.6, 0.32, 1.6],
} as const;

// ============================================================================
// SPRING PRESETS
// ============================================================================

export const springs = {
  gentle: { type: "spring", stiffness: 120, damping: 14 } as SpringConfig,
  wobbly: { type: "spring", stiffness: 180, damping: 12 } as SpringConfig,
  stiff: { type: "spring", stiffness: 400, damping: 30 } as SpringConfig,
  slow: { type: "spring", stiffness: 80, damping: 20 } as SpringConfig,
  bouncy: { type: "spring", stiffness: 300, damping: 10 } as SpringConfig,
  snappy: { type: "spring", stiffness: 500, damping: 25 } as SpringConfig,
} as const;

// ============================================================================
// STAGGERED PAGE LOAD
// ============================================================================

export const staggerContainer = (
  staggerChildren = 0.1,
  delayChildren = 0,
): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easings.smoothOut,
    },
  },
};

export const staggerItemScale: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: easings.snappyOut,
    },
  },
};

export const staggerItemSlide: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: easings.smoothOut,
    },
  },
};

// ============================================================================
// PARALLAX UTILITIES
// ============================================================================

export const getParallaxOffset = (
  scrollProgress: number,
  speed: number = 0.5,
  offset: number = 0,
): number => {
  return offset + scrollProgress * speed * 100;
};

export const parallaxRange = (
  speed: number = 0.5,
): [(progress: number) => number] => {
  return [(progress: number) => progress * speed * 100];
};

// ============================================================================
// BUTTON ANIMATIONS
// ============================================================================

export const buttonTap: TargetAndTransition = {
  scale: 0.95,
  transition: { duration: 0.1 },
};

export const buttonHover: TargetAndTransition = {
  scale: 1.02,
  transition: { duration: 0.2 },
};

export const buttonVariants: Variants = {
  idle: { scale: 1 },
  hover: { scale: 1.02 },
  tap: { scale: 0.95 },
};

// ============================================================================
// LINK UNDERLINE ANIMATION
// ============================================================================

export const underlineExpand: Variants = {
  idle: { scaleX: 0, originX: 0 },
  hover: {
    scaleX: 1,
    transition: { duration: 0.3, ease: easings.snappyOut },
  },
};

export const underlineExpandCenter: Variants = {
  idle: { scaleX: 0, originX: 0.5 },
  hover: {
    scaleX: 1,
    transition: { duration: 0.3, ease: easings.snappyOut },
  },
};

// ============================================================================
// CARD LIFT ON HOVER
// ============================================================================

export const cardLift: Variants = {
  idle: {
    y: 0,
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
  hover: {
    y: -8,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
    transition: {
      duration: 0.3,
      ease: easings.smoothOut,
    },
  },
};

export const cardLiftSubtle: Variants = {
  idle: { y: 0, scale: 1 },
  hover: {
    y: -4,
    scale: 1.01,
    transition: { duration: 0.25, ease: easings.smoothOut },
  },
};

// ============================================================================
// ICON ANIMATIONS
// ============================================================================

export const iconSpin: Variants = {
  idle: { rotate: 0, scale: 1 },
  hover: {
    rotate: 360,
    scale: 1.1,
    transition: { duration: 0.5, ease: easings.smooth },
  },
};

export const iconPulse: Variants = {
  idle: { scale: 1 },
  hover: {
    scale: [1, 1.2, 1],
    transition: { duration: 0.4 },
  },
};

export const iconBounce: Variants = {
  idle: { y: 0 },
  hover: {
    y: [0, -5, 0],
    transition: { duration: 0.4, ease: easings.bounce },
  },
};

export const iconWiggle: Variants = {
  idle: { rotate: 0 },
  hover: {
    rotate: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.5 },
  },
};

// ============================================================================
// NAV BACKDROP BLUR TRANSITION
// ============================================================================

export const navBackdrop: Variants = {
  transparent: {
    backgroundColor: "rgba(0, 0, 0, 0)",
    backdropFilter: "blur(0px)",
  },
  blurred: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(12px)",
    transition: { duration: 0.3, ease: easings.smooth },
  },
};

// ============================================================================
// MOBILE MENU SLIDE IN
// ============================================================================

export const mobileMenuSlide: Variants = {
  closed: {
    x: "100%",
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: easings.smooth,
    },
  },
  open: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: easings.snappyOut,
    },
  },
};

export const mobileMenuOverlay: Variants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
};

export const mobileMenuItems: Variants = {
  closed: { opacity: 0, x: 20 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: easings.snappyOut,
    },
  }),
};

// ============================================================================
// TOAST NOTIFICATIONS
// ============================================================================

export const toastSlideUp: Variants = {
  initial: {
    opacity: 0,
    y: 50,
    scale: 0.9,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: easings.snappyOut,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.9,
    transition: {
      duration: 0.3,
      ease: easings.smoothIn,
    },
  },
};

// ============================================================================
// MODAL ANIMATIONS
// ============================================================================

export const modalOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, delay: 0.1 },
  },
};

export const modalContent: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: easings.snappyOut,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: {
      duration: 0.2,
      ease: easings.smoothIn,
    },
  },
};

// ============================================================================
// FILTER/LAYOUT ANIMATIONS
// ============================================================================

export const layoutTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

export const filterItem: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: easings.snappyOut },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// FORM ERROR SHAKE
// ============================================================================

export const shakeError: Variants = {
  idle: { x: 0 },
  shake: {
    x: [0, -10, 10, -10, 10, -5, 5, 0],
    transition: { duration: 0.5 },
  },
};

// ============================================================================
// SUCCESS ANIMATIONS
// ============================================================================

export const successFlash: Variants = {
  idle: { backgroundColor: "transparent" },
  success: {
    backgroundColor: ["transparent", "rgba(34, 197, 94, 0.2)", "transparent"],
    transition: { duration: 0.6 },
  },
};

export const checkmarkDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.5, ease: easings.smoothOut },
      opacity: { duration: 0.2 },
    },
  },
};

// ============================================================================
// IMAGE ZOOM ON HOVER
// ============================================================================

export const imageZoom: Variants = {
  idle: { scale: 1 },
  hover: {
    scale: 1.1,
    transition: { duration: 0.4, ease: easings.smooth },
  },
};

export const imageZoomSubtle: Variants = {
  idle: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.6, ease: easings.smooth },
  },
};

// ============================================================================
// TEXT FADE IN
// ============================================================================

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easings.smoothOut,
    },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easings.smoothOut },
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easings.smoothOut },
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easings.smoothOut },
  },
};

// ============================================================================
// PAGE TRANSITIONS
// ============================================================================

export const pageExit: Variants = {
  initial: { opacity: 1, y: 0 },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: easings.smoothIn,
    },
  },
};

export const pageEnter: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easings.smoothOut,
    },
  },
};

// ============================================================================
// FLIP CARD
// ============================================================================

export const flipCard: Variants = {
  front: {
    rotateY: 0,
    transition: { duration: 0.6, ease: easings.smooth },
  },
  back: {
    rotateY: 180,
    transition: { duration: 0.6, ease: easings.smooth },
  },
};

// ============================================================================
// GALLERY TRANSITIONS
// ============================================================================

export const gallerySlide = (direction: 1 | -1): Variants => ({
  enter: {
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  },
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: easings.snappyOut,
    },
  },
  exit: {
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: easings.smoothIn,
    },
  },
});

// ============================================================================
// TYPEWRITER UTILITY
// ============================================================================

export const typewriter = (
  text: string,
  onUpdate: (displayText: string) => void,
  speed: number = 50,
  onComplete?: () => void,
) => {
  let index = 0;

  const type = () => {
    if (index <= text.length) {
      onUpdate(text.slice(0, index));
      index++;
      setTimeout(type, speed);
    } else if (onComplete) {
      onComplete();
    }
  };

  type();
};

// ============================================================================
// REDUCED MOTION UTILITIES
// ============================================================================

export const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const getMotionSafeVariant = <T extends Variants>(
  fullVariant: T,
  reducedVariant: T,
): T => {
  return prefersReducedMotion() ? reducedVariant : fullVariant;
};

export const reducedMotionFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

// ============================================================================
// TOAST SLIDE RIGHT
// ============================================================================

export const toastSlideRight: Variants = {
  initial: { opacity: 0, x: 100 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: easings.snappyOut },
  },
  exit: {
    opacity: 0,
    x: 100,
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// MODAL SLIDE UP
// ============================================================================

export const modalSlideUp: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: easings.snappyOut },
  },
  exit: {
    opacity: 0,
    y: "100%",
    transition: { duration: 0.3 },
  },
};

// ============================================================================
// PLAY/PAUSE MORPH
// ============================================================================

export const playPauseMorph: Variants = {
  play: {
    d: "M8 5v14l11-7z",
    transition: { duration: 0.3, ease: easings.smooth },
  },
  pause: {
    d: "M6 4h4v16H6V4zm8 0h4v16h-4V4z",
    transition: { duration: 0.3, ease: easings.smooth },
  },
};

// ============================================================================
// SCROLL ARROW
// ============================================================================

export const scrollArrowBounce: Variants = {
  animate: {
    y: [0, 10, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: easings.smooth,
    },
  },
};

export const scrollArrowFade: Variants = {
  visible: { opacity: 1, y: 0 },
  hidden: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

// ============================================================================
// SOCIAL ICON HOVER
// ============================================================================

export const socialIconHover = (hoverColor: string): Variants => ({
  idle: {
    color: "currentColor",
    scale: 1,
  },
  hover: {
    color: hoverColor,
    scale: 1.15,
    transition: { duration: 0.2 },
  },
});

// ============================================================================
// INPUT FOCUS RING
// ============================================================================

export const focusRingExpand: Variants = {
  idle: {
    boxShadow: "0 0 0 0px rgba(212, 175, 55, 0)",
  },
  focus: {
    boxShadow: "0 0 0 3px rgba(212, 175, 55, 0.4)",
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// TIMELINE DRAW
// ============================================================================

export const timelineDrawLine: Variants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 1,
      ease: easings.smooth,
    },
  },
};

export const timelineDrawPath: Variants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: {
      duration: 1.5,
      ease: easings.smooth,
    },
  },
};

// ============================================================================
// STEP PULSE
// ============================================================================

export const stepPulse: Variants = {
  inactive: { scale: 1, opacity: 0.5 },
  active: {
    scale: [1, 1.1, 1],
    opacity: 1,
    transition: {
      scale: {
        repeat: Infinity,
        duration: 2,
        ease: easings.smooth,
      },
    },
  },
  completed: { scale: 1, opacity: 1 },
};

// ============================================================================
// LOGO RESIZE ON SCROLL
// ============================================================================

export const logoResize = (scrolled: boolean): TargetAndTransition => ({
  scale: scrolled ? 0.8 : 1,
  transition: { duration: 0.3, ease: easings.smooth },
});

// ============================================================================
// TOGGLE SWITCH
// ============================================================================

export const toggleSwitch: Variants = {
  off: { x: 0 },
  on: {
    x: 20,
    transition: springs.snappy,
  },
};

export const toggleBackground: Variants = {
  off: { backgroundColor: "#374151" },
  on: {
    backgroundColor: "#D4AF37",
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// ACCORDION
// ============================================================================

export const accordionContent: Variants = {
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.3, ease: easings.smooth },
      opacity: { duration: 0.2 },
    },
  },
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.3, ease: easings.smooth },
      opacity: { duration: 0.3, delay: 0.1 },
    },
  },
};

export const accordionIcon: Variants = {
  closed: { rotate: 0 },
  open: {
    rotate: 180,
    transition: { duration: 0.3, ease: easings.smooth },
  },
};

// ============================================================================
// TOOLTIP
// ============================================================================

export const tooltipFade: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.15,
      ease: easings.snappyOut,
    },
  },
};

// ============================================================================
// PILLS COLOR FILL
// ============================================================================

export const pillFill: Variants = {
  idle: {
    backgroundColor: "transparent",
    color: "currentColor",
  },
  active: {
    backgroundColor: "#D4AF37",
    color: "#000000",
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// STATS COUNT UP
// ============================================================================

export const countUpTransition: Transition = {
  duration: 2,
  ease: easings.smoothOut,
};

export const createCountUp = (
  from: number,
  to: number,
  duration: number = 2000,
  onUpdate: (value: number) => void,
) => {
  const startTime = performance.now();

  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - (1 - progress) * (1 - progress);
    const currentValue = from + (to - from) * easeProgress;

    onUpdate(Math.round(currentValue));

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
};

// ============================================================================
// WAVEFORM BARS
// ============================================================================

export const waveformBar = (delay: number): Variants => ({
  idle: { scaleY: 0.3 },
  animate: {
    scaleY: [0.3, 1, 0.3],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      delay,
      ease: easings.smooth,
    },
  },
});

// ============================================================================
// CSS KEYFRAME STRINGS
// ============================================================================

export const rotateGradientKeyframes = `
@keyframes rotateGradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
`;

export const shimmerBorderKeyframes = `
@keyframes shimmerBorder {
  0% { background-position: 200% center; }
  100% { background-position: -200% center; }
}
`;

export const skeletonShimmerKeyframes = `
@keyframes skeletonShimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
`;

// ============================================================================
// SMOOTH SCROLL UTILITY
// ============================================================================

export const smoothScrollTo = (
  elementId: string,
  offset: number = 0,
  duration: number = 800,
) => {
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
};

// ============================================================================
// VIDEO FADE IN
// ============================================================================

export const videoFadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: easings.smooth,
    },
  },
};

// ============================================================================
// MAP PIN DROP
// ============================================================================

export const pinDrop: Variants = {
  hidden: {
    y: -100,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 15,
    },
  },
};

export const pinBounce: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      ease: easings.bounce,
    },
  },
};

// ============================================================================
// GALLERY FADE
// ============================================================================

export const galleryFade: Variants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3 },
  },
};

// ============================================================================
// THEME SWITCH FADE
// ============================================================================

export const themeFade: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// CUSTOM CURSOR
// ============================================================================

export interface CursorState {
  x: number;
  y: number;
  isHovering: boolean;
  isClicking: boolean;
}

export const cursorVariants: Variants = {
  default: {
    scale: 1,
    backgroundColor: "rgba(212, 175, 55, 0.5)",
  },
  hover: {
    scale: 1.5,
    backgroundColor: "rgba(212, 175, 55, 0.8)",
    transition: { duration: 0.2 },
  },
  click: {
    scale: 0.8,
    transition: { duration: 0.1 },
  },
};

// ============================================================================
// CONFETTI UTILITIES
// ============================================================================

export interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  color: string;
}

export const confettiColors = [
  "#D4AF37", // Gold
  "#FFD700", // Bright Gold
  "#B8860B", // Dark Gold
  "#F0E68C", // Khaki
  "#DAA520", // Goldenrod
];

export const confettiVariants: Variants = {
  initial: (particle: ConfettiParticle) => ({
    x: particle.x,
    y: particle.y,
    rotate: 0,
    scale: 1,
    opacity: 1,
  }),
  animate: (particle: ConfettiParticle) => ({
    x: particle.x + (Math.random() - 0.5) * 200,
    y: particle.y + Math.random() * 400 + 200,
    rotate: particle.rotation + Math.random() * 720,
    scale: 0,
    opacity: 0,
    transition: {
      duration: 2 + Math.random(),
      ease: easings.smooth,
    },
  }),
};

// ============================================================================
// INTERSECTION OBSERVER UTILITIES
// ============================================================================

export interface InViewOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const inViewConfig = (options?: InViewOptions) => ({
  once: options?.triggerOnce ?? true,
  amount: options?.threshold ?? 0.3,
  margin: options?.rootMargin ?? "0px",
});
