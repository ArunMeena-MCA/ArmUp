/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#070B12", // page background - near-black navy
          panel: "#0F1620", // raised card background
          panel2: "#131C29", // secondary raised surface
          line: "#1D2734", // hairline borders/dividers
        },
        ink: {
          DEFAULT: "#E7ECF5", // primary text
          muted: "#8996AC", // secondary text
          faint: "#5C6B82", // tertiary/disabled text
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
