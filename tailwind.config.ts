import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
        extend: {
      backdropBlur: {
        xs: "2px"
      },
      colors: {
        background: "#14181f",
        secondary: "#1e242c",
        card: "rgba(255,255,255,0.05)",
        accent: "#FACC15",
        gold: "#FACC15",
        text: "#F8FAFC"
      },
            fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      }
    }
  },
  plugins: []
};

export default config;
