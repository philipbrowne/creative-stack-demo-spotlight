"use client";

import { useTheme, themes } from "@/components/ThemeProvider";
import { themeIds } from "@/config/themes";

/**
 * Theme Toggle Button - cycles through available themes
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const currentTheme = themes[theme];

  const cycleTheme = () => {
    const currentIndex = themeIds.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themeIds.length;
    setTheme(themeIds[nextIndex]);
  };

  return (
    <button
      onClick={cycleTheme}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-surface-card text-content-secondary transition-all hover:border-stroke hover:text-content focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 focus:ring-offset-surface"
      aria-label={`Current theme: ${currentTheme.name}. Click to change.`}
      title={`Theme: ${currentTheme.name}`}
    >
      <span
        className="flex h-5 w-5 overflow-hidden rounded-full"
        aria-hidden="true"
      >
        <span
          className="w-1/2 h-full"
          style={{ backgroundColor: currentTheme.colors.background }}
        />
        <span
          className="w-1/2 h-full"
          style={{ backgroundColor: currentTheme.colors.primary }}
        />
      </span>
    </button>
  );
}

export default ThemeToggle;
