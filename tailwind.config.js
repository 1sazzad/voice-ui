/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: {
          DEFAULT: "#0A0A0A",
          raised: "#0F0F0F",
          elevated: "#141414",
        },
        line: {
          DEFAULT: "#1F2937",
          soft: "#18181B",
          strong: "#27272A",
        },
        // Fexa brand accent. Swap `brand.DEFAULT` to change the whole landing page.
        brand: {
          DEFAULT: "#00EB9E",
          bright: "#00FF88",
          soft: "#34D399",
          mid: "#10B981",
          deep: "#059669",
          dark: "#064E3B",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "Plus Jakarta Sans",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 0 50px rgba(0, 235, 158, 0.28)",
        "glow-sm": "0 0 24px rgba(0, 235, 158, 0.22)",
        card: "0 24px 70px rgba(0, 0, 0, 0.55)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        wave: {
          "0%, 100%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        grow: {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        ring: {
          "0%": { transform: "scale(1)", opacity: "0.65" },
          "100%": { transform: "scale(1.65)", opacity: "0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(0, 235, 158, 0.45)" },
          "50%": { opacity: "0.7", boxShadow: "0 0 0 5px rgba(0, 235, 158, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        caret: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        packet: {
          "0%": { left: "0%", opacity: "0" },
          "15%": { opacity: "1" },
          "85%": { opacity: "1" },
          "100%": { left: "100%", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 60s) linear infinite",
        "marquee-reverse": "marquee-reverse var(--marquee-duration, 60s) linear infinite",
        wave: "wave 0.9s ease-in-out infinite",
        "fade-up": "fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.4s ease both",
        grow: "grow 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        ring: "ring 1.8s ease-out infinite",
        "pulse-dot": "pulse-dot 1.9s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        caret: "caret 0.9s steps(1) infinite",
        packet: "packet 1.7s linear infinite",
      },
    },
  },
  plugins: [require('daisyui')],
}
