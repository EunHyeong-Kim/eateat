import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      sans: ["OngleipParkDahyeon", "Arial", "Helvetica", "sans-serif"],
    },
    extend: {
      colors: {
        foreground: "var(--foreground)",
        primary: {
          50: "#FFF0F7",
          100: "#FFE0EF",
          200: "#FFC2DF",
          300: "#FF94C6",
          400: "#FF5CA8",
          500: "#E91E8C",
          600: "#D4167D",
          700: "#B01068",
          800: "#8C0D53",
          900: "#6B0A40",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        shake: "shake 0.4s ease-in-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-6px)" },
          "75%": { transform: "translateX(6px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
