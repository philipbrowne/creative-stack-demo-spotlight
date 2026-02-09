"use client";

import { useState, useEffect, useCallback } from "react";

// Konami Code: Up, Up, Down, Down, Left, Right, Left, Right, B, A
const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

interface EasterEggProps {
  /** Custom action when Konami code is entered */
  onActivate?: () => void;
  /** Show default celebration effect */
  showCelebration?: boolean;
  /** Custom message to display */
  message?: string;
}

/**
 * EasterEgg Component
 * Listens for Konami code and triggers a celebration
 */
export default function EasterEgg({
  onActivate,
  showCelebration = true,
  message = "You found the secret!",
}: EasterEggProps) {
  const [inputSequence, setInputSequence] = useState<string[]>([]);
  const [isActivated, setIsActivated] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; style: React.CSSProperties }>
  >([]);

  const triggerCelebration = useCallback(() => {
    if (showCelebration) {
      // Generate confetti particles
      const particles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 0.5}s`,
          backgroundColor: [
            "var(--primary)",
            "#ff6b6b",
            "#4ecdc4",
            "#ffe66d",
            "#95e1d3",
          ][Math.floor(Math.random() * 5)],
        } as React.CSSProperties,
      }));
      setConfetti(particles);

      // Clear confetti after animation
      setTimeout(() => setConfetti([]), 3000);
    }

    // Call custom handler
    onActivate?.();

    // Hide message after delay
    setTimeout(() => setIsActivated(false), 4000);
  }, [onActivate, showCelebration]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const newSequence = [...inputSequence, event.code].slice(
        -KONAMI_CODE.length,
      );
      setInputSequence(newSequence);

      // Check if sequence matches Konami code
      if (
        newSequence.length === KONAMI_CODE.length &&
        newSequence.every((key, index) => key === KONAMI_CODE[index])
      ) {
        setIsActivated(true);
        triggerCelebration();
        setInputSequence([]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inputSequence, triggerCelebration]);

  return (
    <>
      {/* Confetti */}
      {confetti.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
          {confetti.map((particle) => (
            <div
              key={particle.id}
              className="absolute top-0 h-3 w-3 animate-[confetti-fall_3s_ease-out_forwards]"
              style={particle.style}
            />
          ))}
        </div>
      )}

      {/* Success Message */}
      {isActivated && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-surface/50 backdrop-blur-sm">
          <div className="animate-in rounded-2xl border border-stroke bg-surface-secondary p-8 text-center shadow-2xl">
            <div className="mb-4 text-6xl">🎉</div>
            <h2 className="text-2xl font-bold text-content">{message}</h2>
            <p className="mt-2 text-content-secondary">
              Konami Code Activated!
            </p>
            <div className="mt-4 flex justify-center gap-1 text-xs text-content-muted">
              {["↑", "↑", "↓", "↓", "←", "→", "←", "→", "B", "A"].map(
                (key, i) => (
                  <span
                    key={i}
                    className="rounded border border-stroke-subtle bg-surface-tertiary px-2 py-1 font-mono"
                  >
                    {key}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add confetti animation to head */}
      <style jsx global>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
