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
        bg: {
          dark: "#07080A",
          surface: "#0E1017",
          card: "#131622",
          "card-hover": "#1A1E2D",
        },
        primary: {
          volt: "#CCFF00",
          "volt-dark": "#9ECA00",
        },
        accent: {
          flame: "#FF3B30",
          orange: "#FF6B00",
          cyan: "#00F0FF",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          highlight: "rgba(204, 255, 0, 0.35)",
        },
        text: {
          main: "#FFFFFF",
          muted: "#94A3B8",
          dim: "#64748B",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        accent: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
      },
      boxShadow: {
        card: "0 15px 35px -10px rgba(0, 0, 0, 0.6)",
        volt: "0 0 20px rgba(204, 255, 0, 0.3)",
        cyan: "0 0 20px rgba(0, 240, 255, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
