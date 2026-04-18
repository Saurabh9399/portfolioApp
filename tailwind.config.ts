import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-raised": "var(--surface-raised)",
        "surface-hover": "var(--surface-hover)",
        foreground: "var(--foreground)",
        "foreground-soft": "var(--foreground-soft)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "accent-light": "var(--accent-light)",
        "accent-secondary": "var(--accent-secondary)",
        border: "var(--border)",
      },
      backgroundImage: {
        "gradient-primary": "var(--gradient-primary)",
        "gradient-hero": "var(--gradient-hero-bg)",
        "gradient-text-custom": "var(--gradient-text)",
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
        "glow-sm": "0 0 20px var(--accent-glow)",
        "glow-lg": "0 0 60px var(--accent-glow), 0 0 120px rgba(99,102,241,0.10)",
        card: "var(--shadow-card)",
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.21, 0.47, 0.32, 0.98) forwards",
        "fade-in": "fade-in 0.4s ease forwards",
        float: "float 5s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        gradient: "gradient-shift 5s ease infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        blink: "blink 1s step-end infinite",
        scroll: "scroll-bounce 1.8s ease-in-out infinite",
        "orb-1": "orb-pulse 8s ease-in-out infinite",
        "orb-2": "orb-pulse 10s ease-in-out infinite reverse",
        "orb-3": "orb-pulse 12s ease-in-out infinite",
        shimmer: "shimmer 1.8s ease-in-out infinite",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px var(--accent-glow)" },
          "50%": { boxShadow: "0 0 50px var(--accent-glow-strong)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "scroll-bounce": {
          "0%, 100%": { transform: "translateY(0)", opacity: "1" },
          "50%": { transform: "translateY(8px)", opacity: "0.4" },
        },
        "orb-pulse": {
          "0%, 100%": { transform: "scale(1) translate(0, 0)", opacity: "0.6" },
          "33%": { transform: "scale(1.08) translate(-20px, 10px)", opacity: "0.8" },
          "66%": { transform: "scale(0.95) translate(15px, -10px)", opacity: "0.5" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
