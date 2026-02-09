"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  type ThemeId,
  type ThemeEffects,
  defaultTheme,
  defaultEffects,
  themes,
  getTheme,
} from "@/config/themes";
import { siteConfig } from "@/config/site";

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  effects: ThemeEffects;
  setEffect: <K extends keyof ThemeEffects>(
    key: K,
    value: ThemeEffects[K],
  ) => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = "creative-stack-theme";

// Use site config theme if set, otherwise fall back to default
const initialTheme: ThemeId =
  siteConfig.theme && siteConfig.theme in themes
    ? siteConfig.theme
    : defaultTheme;

const EFFECT_STORAGE_PREFIX = "creative-stack-";
const EFFECT_DATA_ATTRS: Record<keyof ThemeEffects, string> = {
  glassmorphism: "data-glassmorphism",
  gridBackground: "data-grid-bg",
  gradientButtons: "data-gradient-buttons",
  monochrome: "data-monochrome",
  radius: "data-radius",
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(initialTheme);
  const [effects, setEffectsState] = useState<ThemeEffects>(defaultEffects);
  const [mounted, setMounted] = useState(false);

  // Load theme and effects from localStorage on mount
  useEffect(() => {
    try {
      // Load theme
      const storedTheme = localStorage.getItem(STORAGE_KEY);
      if (storedTheme && storedTheme in themes) {
        setThemeState(storedTheme as ThemeId);
        document.documentElement.setAttribute("data-theme", storedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", initialTheme);
      }

      // Load effects
      const loadedEffects: ThemeEffects = { ...defaultEffects };
      (Object.keys(EFFECT_DATA_ATTRS) as Array<keyof ThemeEffects>).forEach(
        (key) => {
          const storageKey =
            EFFECT_STORAGE_PREFIX +
            key.replace(/([A-Z])/g, "-$1").toLowerCase();
          const stored = localStorage.getItem(storageKey);
          if (stored !== null) {
            if (key === "radius") {
              loadedEffects[key] = stored as ThemeEffects["radius"];
            } else {
              (loadedEffects as Record<string, unknown>)[key] =
                stored === "true";
            }
            document.documentElement.setAttribute(
              EFFECT_DATA_ATTRS[key],
              stored,
            );
          }
        },
      );
      setEffectsState(loadedEffects);
    } catch {
      // Ignore localStorage errors (e.g., private browsing, disabled localStorage)
      document.documentElement.setAttribute("data-theme", initialTheme);
    }
    setMounted(true);
  }, []);

  const setTheme = useCallback((newTheme: ThemeId) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
    } catch {
      // Ignore localStorage errors (e.g., quota exceeded, private browsing)
    }
    document.documentElement.setAttribute("data-theme", newTheme);
  }, []);

  const setEffect = useCallback(
    <K extends keyof ThemeEffects>(key: K, value: ThemeEffects[K]) => {
      setEffectsState((prev) => ({ ...prev, [key]: value }));
      const storageKey =
        EFFECT_STORAGE_PREFIX + key.replace(/([A-Z])/g, "-$1").toLowerCase();
      const stringValue = String(value);
      try {
        localStorage.setItem(storageKey, stringValue);
      } catch {
        // Ignore localStorage errors (e.g., quota exceeded, private browsing)
      }
      document.documentElement.setAttribute(
        EFFECT_DATA_ATTRS[key],
        stringValue,
      );
    },
    [],
  );

  // LCP Optimization: Render children immediately instead of returning null
  // The inline script in layout.tsx handles theme flash prevention
  // Returning null would block all content including LCP elements
  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, effects, setEffect, mounted }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export { getTheme, themes };
