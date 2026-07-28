import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#080B10",
        panel: "#0F141C",
        "panel-2": "#141B26",
        line: "#1E2733",
        ink: "#E7EDF4",
        "ink-dim": "#8D9BAC",
        "ink-faint": "#5A6675",
        amber: {
          DEFAULT: "#FFB454",
          dim: "#B8843C",
        },
        cyan: {
          DEFAULT: "#5CC8FF",
          dim: "#3E8FB0",
        },
        "light-bg": "#F6F7F9",
        "light-panel": "#FFFFFF",
        "light-ink": "#0E141B",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        scanline: "scanline 6s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
