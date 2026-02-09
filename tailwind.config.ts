import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      transitionDuration: {
        DEFAULT: "300ms",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
      maxWidth: {
        "8xl": "88rem",
        content: "var(--content-max-width)",
      },
      width: {
        "container-sm": "var(--container-sm)",
        "container-md": "var(--container-md)",
        "container-lg": "var(--container-lg)",
        "container-xl": "var(--container-xl)",
      },
      spacing: {
        "safe-top": "env(safe-area-inset-top)",
        "safe-bottom": "env(safe-area-inset-bottom)",
        "safe-left": "env(safe-area-inset-left)",
        "safe-right": "env(safe-area-inset-right)",
        "content-xs": "12px",
        "content-sm": "16px",
        "content-md": "24px",
        "content-lg": "32px",
        "content-xl": "48px",
        "section-sm": "48px",
        "section-md": "80px",
        "section-lg": "128px",
      },
      borderRadius: {
        DEFAULT: "0",
        none: "0",
        "theme-sm": "var(--radius-sm)",
        "theme-md": "var(--radius-md)",
        "theme-lg": "var(--radius-lg)",
        "theme-xl": "var(--radius-xl)",
      },
      letterSpacing: {
        "widest-xl": "0.2em",
      },
      boxShadow: {
        "elevation-1": "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
        "elevation-2": "0 3px 6px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.12)",
        "elevation-3":
          "0 10px 20px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.10)",
        "elevation-4":
          "0 15px 25px rgba(0,0,0,0.15), 0 5px 10px rgba(0,0,0,0.05)",
        "glow-sm": "0 0 15px rgba(var(--primary-rgb), 0.15)",
        "glow-md": "0 0 30px rgba(var(--primary-rgb), 0.20)",
        "glow-lg": "0 0 45px rgba(var(--primary-rgb), 0.25)",
        hover:
          "0 8px 24px rgba(0,0,0,0.12), 0 0 20px rgba(var(--primary-rgb), 0.08)",
        active: "0 2px 8px rgba(0,0,0,0.15)",
      },
      colors: {
        // Semantic surface colors (mode-aware)
        surface: {
          DEFAULT: "var(--bg-primary)",
          secondary: "var(--bg-secondary)",
          tertiary: "var(--bg-tertiary)",
          card: "var(--bg-card)",
          elevated: "var(--bg-elevated)",
          tinted: "var(--bg-tinted)",
        },
        // Semantic content/text colors (mode-aware)
        content: {
          DEFAULT: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          tertiary: "var(--text-tertiary)",
          muted: "var(--text-muted)",
        },
        // Semantic border/stroke colors (mode-aware)
        stroke: {
          subtle: "var(--border-subtle)",
          DEFAULT: "var(--border-default)",
        },
        // Primary gold accent - the signature "Founders Club" feel
        primary: {
          DEFAULT: "var(--primary)",
          light: "var(--primary-light)",
          dark: "var(--primary-dark)",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C652",
          dark: "#C5A028",
          hover: "#C5A028",
          50: "#fdf8e1",
          100: "#f9edb3",
          200: "#f5e085",
          300: "#f0d357",
          400: "#e6c02e",
          500: "#D4AF37",
          600: "#b8942e",
          700: "#967625",
          800: "#74591c",
          900: "#523c13",
          950: "#3a2a0d",
        },
        // Brass color palette (ported from web-portfolio)
        brass: {
          50: "#fdf8e1",
          100: "#f9edb3",
          200: "#f5e085",
          300: "#f0d357",
          400: "#e6c02e",
          500: "#D4AF37",
          600: "#b8942e",
          700: "#967625",
          800: "#74591c",
          900: "#523c13",
        },
        dark: {
          DEFAULT: "#0a0a0a",
          900: "#111111",
          800: "#1a1a1a",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-lato)", "system-ui", "sans-serif"],
        mono: ["var(--font-fira-code)", "monospace"],
      },
      animation: {
        "slow-zoom": "zoom 20s ease-in-out infinite alternate",
        shimmer: "shimmer 1.5s infinite",
        "gradient-rotate": "gradient-rotate 5s ease infinite",
        "shimmer-border": "shimmer-border 2s linear infinite",
        pulse: "pulse 2s ease-in-out infinite",
        bounce: "bounce 1.5s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        wiggle: "wiggle 0.5s ease-in-out",
        shake: "shake 0.5s ease-in-out",
        "wave-bar": "wave-bar 0.8s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "fade-in-down": "fade-in-down 0.6s ease-out forwards",
        "fade-in-left": "fade-in-left 0.6s ease-out forwards",
        "fade-in-right": "fade-in-right 0.6s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "draw-line": "draw-line 2s ease-out forwards",
        "pin-drop":
          "pin-drop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
        "confetti-fall": "confetti-fall 3s ease-out forwards",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        zoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "gradient-rotate": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "shimmer-border": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        pulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        bounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-5deg)" },
          "75%": { transform: "rotate(5deg)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-5px)" },
          "20%, 40%, 60%, 80%": { transform: "translateX(5px)" },
        },
        "wave-bar": {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          from: { opacity: "0", transform: "translateY(-20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "draw-line": {
          from: { strokeDashoffset: "1000" },
          to: { strokeDashoffset: "0" },
        },
        "pin-drop": {
          "0%": { transform: "translateY(-50px)", opacity: "0" },
          "60%": { transform: "translateY(5px)", opacity: "1" },
          "80%": { transform: "translateY(-3px)" },
          "100%": { transform: "translateY(0)" },
        },
        "confetti-fall": {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
          "100%": {
            transform: "translateY(100vh) rotate(720deg)",
            opacity: "0",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
