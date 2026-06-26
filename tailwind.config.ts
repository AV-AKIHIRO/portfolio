import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary":    "var(--bg-primary)",
        "bg-secondary":  "var(--bg-secondary)",
        "bg-tertiary":   "var(--bg-tertiary)",
        "text-primary":  "var(--text-primary)",
        "text-secondary":"var(--text-secondary)",
        "text-muted":    "var(--text-muted)",
        accent:          "var(--accent)",
        "accent-light":  "var(--accent-light)",
        border:          "var(--border)",
        "border-hover":  "var(--border-hover)",
        green:           "var(--green)",
        amber:           "var(--amber)",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "sans-serif"],
        body:    ["var(--font-inter)", "sans-serif"],
        mono:    ["var(--font-geist-mono)", "var(--font-jetbrains)", "monospace"],
      },
      fontSize: {
        hero:    ["clamp(3rem, 8vw, 5.5rem)",    { lineHeight: "1.2" }],
        tagline: ["clamp(1.25rem, 3vw, 1.75rem)", { lineHeight: "1.4" }],
        h2:      ["clamp(1.5rem, 3vw, 2rem)",     { lineHeight: "1.4" }],
      },
      animation: {
        "orb-drift-1": "orb1 12s ease-in-out infinite alternate",
        "orb-drift-2": "orb2 10s ease-in-out infinite alternate",
        "orb-drift-3": "orb3  8s ease-in-out infinite alternate",
        "bounce-slow": "bounceSlow 2s ease-in-out infinite",
        pulse:         "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        orb1: {
          "0%":   { transform: "translate(0px, 0px) scale(1)" },
          "100%": { transform: "translate(60px, -40px) scale(1.1)" },
        },
        orb2: {
          "0%":   { transform: "translate(0px, 0px) scale(1)" },
          "100%": { transform: "translate(-50px, 50px) scale(0.95)" },
        },
        orb3: {
          "0%":   { transform: "translate(0px, 0px) scale(1)" },
          "100%": { transform: "translate(30px, 40px) scale(1.05)" },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
