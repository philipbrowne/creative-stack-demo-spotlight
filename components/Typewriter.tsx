"use client";

import { useEffect, useState, useMemo } from "react";

export interface TypewriterProps {
  /** Text to type (single string or array for looping) */
  text: string | string[];
  /** Typing speed in ms per character */
  speed?: number;
  /** Initial delay before typing starts */
  delay?: number;
  /** Show blinking cursor */
  cursor?: boolean;
  /** Loop through text array */
  loop?: boolean;
  /** Pause duration between texts when looping */
  pauseDuration?: number;
  /** Delete speed (relative to typing speed) */
  deleteSpeed?: number;
  /** CSS class for the text */
  className?: string;
  /** CSS class for the cursor */
  cursorClassName?: string;
  /** Callback when typing completes */
  onComplete?: () => void;
}

/**
 * Typewriter text effect component
 * Types out text character by character with optional cursor
 */
export default function Typewriter({
  text,
  speed = 50,
  delay = 0,
  cursor = true,
  loop = false,
  pauseDuration = 2000,
  deleteSpeed = 0.5,
  className = "",
  cursorClassName = "",
  onComplete,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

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

          // If we're at the last text and not looping, call onComplete
          if (!loop && currentIndex === texts.length - 1) {
            onComplete?.();
            return;
          }

          // If looping or more texts, wait then delete
          if (loop || currentIndex < texts.length - 1) {
            timeout = setTimeout(() => {
              setIsDeleting(true);
              let eraseIndex = currentText.length;

              const erase = () => {
                if (eraseIndex >= 0) {
                  setDisplayText(currentText.slice(0, eraseIndex));
                  eraseIndex--;
                  timeout = setTimeout(erase, speed * deleteSpeed);
                } else {
                  setIsDeleting(false);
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
  }, [
    currentIndex,
    texts,
    speed,
    delay,
    loop,
    pauseDuration,
    deleteSpeed,
    onComplete,
  ]);

  return (
    <span className={className}>
      {displayText}
      {cursor && (
        <span
          className={`inline-block w-[2px] bg-current animate-pulse ${
            isTyping || isDeleting ? "opacity-100" : "animate-blink"
          } ${cursorClassName}`}
          aria-hidden="true"
        >
          |
        </span>
      )}
    </span>
  );
}

/**
 * Hook for typewriter effect (for more control)
 */
export function useTypewriter(
  text: string | string[],
  options: Omit<TypewriterProps, "text" | "className" | "cursorClassName"> = {},
) {
  const {
    speed = 50,
    delay = 0,
    cursor = true,
    loop = false,
    pauseDuration = 2000,
    deleteSpeed = 0.5,
    onComplete,
  } = options;

  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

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

          if (!loop && currentIndex === texts.length - 1) {
            setIsComplete(true);
            onComplete?.();
            return;
          }

          if (loop || currentIndex < texts.length - 1) {
            timeout = setTimeout(() => {
              let eraseIndex = currentText.length;
              const erase = () => {
                if (eraseIndex >= 0) {
                  setDisplayText(currentText.slice(0, eraseIndex));
                  eraseIndex--;
                  timeout = setTimeout(erase, speed * deleteSpeed);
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
  }, [
    currentIndex,
    texts,
    speed,
    delay,
    loop,
    pauseDuration,
    deleteSpeed,
    onComplete,
  ]);

  return {
    displayText,
    isTyping,
    isComplete,
    cursorVisible: cursor,
  };
}
