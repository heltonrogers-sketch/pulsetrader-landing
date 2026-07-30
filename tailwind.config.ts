import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0E14",
        surface: "#0F1620",
        surface2: "#131C28",
        line: "#1E2A38",
        ink: "#E9EEF3",
        muted: "#8B98A9",
        faint: "#5B6879",
        teal: {
          DEFAULT: "#2BE0C3",
          dim: "#17A18C",
          glow: "#7FF5E2",
        },
        amber: {
          DEFAULT: "#FFB020",
          dim: "#B87C13",
        },
        red: {
          DEFAULT: "#FF5C5C",
          dim: "#C23F3F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(43,224,195,0.06), transparent 60%)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(43,224,195,0.14), transparent 60%)",
      },
      keyframes: {
        draw: {
          "0%": { strokeDashoffset: "1400" },
          "100%": { strokeDashoffset: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        draw: "draw 2.4s ease-out forwards",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        blink: "blink 1.6s ease-in-out infinite",
        ticker: "ticker 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
