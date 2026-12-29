const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Every colour is a CSS variable defined per theme in src/index.css
      colors: {
        void: token("void"),
        ink: token("ink"),
        muted: token("muted"),
        sky: token("sky"),
        violet: token("violet"),
        pink: token("pink"),
        mint: token("mint"),
        amber: token("amber"),
        danger: token("danger"),
        line: "rgb(var(--c-line) / var(--line-alpha))",
      },
      fontFamily: {
        sans: ["Geist Variable", "system-ui", "sans-serif"],
        mono: ["Geist Mono Variable", "ui-monospace", "monospace"],
      },
      borderRadius: { panel: "24px" },
      transitionTimingFunction: { aurora: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
