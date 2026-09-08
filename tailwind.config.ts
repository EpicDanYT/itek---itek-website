import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: { DEFAULT: "#0F7650", deep: "#0A5238", pale: "#E9F3EE" },
        yolk: "#FBAD18",
        ink: "#1B1B1B",
        paper: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-bolden)", "Impact", "sans-serif"],
        body: ['"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
