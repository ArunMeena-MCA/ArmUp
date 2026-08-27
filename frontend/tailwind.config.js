/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "rgb(var(--color-base) / <alpha-value>)",
          panel: "rgb(var(--color-panel) / <alpha-value>)",
          panel2: "rgb(var(--color-panel-2) / <alpha-value>)",
          line: "rgb(var(--color-line) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--color-ink) / <alpha-value>)",
          muted: "rgb(var(--color-ink-muted) / <alpha-value>)",
          faint: "rgb(var(--color-ink-faint) / <alpha-value>)",
        },
        signal: {
          DEFAULT: "#35F0C9", // primary accent - electric teal/mint
          dim: "#1F8F76",
          glow: "#7FFFE0",
        },
        volt: {
          DEFAULT: "#7C5CFF", // secondary accent - violet, used sparingly
          dim: "#5A3FD1",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, #1D2734 1px, transparent 1px), linear-gradient(to bottom, #1D2734 1px, transparent 1px)",
      },
      keyframes: {
        pulseSlow: {
          "0%, 100%": { opacity: 0.4 },
          "50%": { opacity: 1 },
        },
        dash: {
          to: { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
      },
      animation: {
        pulseSlow: "pulseSlow 3s ease-in-out infinite",
        dash: "dash 2s linear forwards",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
