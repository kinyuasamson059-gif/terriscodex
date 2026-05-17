import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./store/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#f7c8d3",
        petal: "#fff1f4",
        nude: "#d8b8a7",
        champagne: "#d6af5f",
        ink: "#171012",
        rosewood: "#7e3f4f"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui"]
      },
      boxShadow: {
        glow: "0 24px 70px rgba(126, 63, 79, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
