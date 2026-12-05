import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,tsx,mdx}",
    "./src/components/**/*.{js,ts,tsx,mdx}",
    "./src/app/**/*.{js,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      colors: {
        cream: {
          DEFAULT: "#FAF5FF",
          50: "#FDFBFF",
          100: "#FAF5FF",
          200: "#F3E8FF",
          300: "#E9D5FF",
        },
        brand: {
          DEFAULT: "#4F46E5",
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          500: "#4F46E5",
          600: "#4338CA",
          700: "#3730A3",
        },
        saffron: {
          DEFAULT: "#D8B4FE",
          50: "#FAF5FF",
          100: "#F3E8FF",
          500: "#D8B4FE",
          600: "#7E22CE",
        },
        absent: {
          DEFAULT: "#E5484D",
          50: "#FDECEC",
          100: "#FAD1D2",
          500: "#E5484D",
          600: "#C93439",
        },
        ink: {
          DEFAULT: "#1E1B2E",
          muted: "#5E5873",
          soft: "#8B84A3",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      boxShadow: {
        card: "0 6px 24px -6px rgba(79, 70, 229, 0.09), 0 1px 4px -1px rgba(30, 27, 46, 0.05)",
        "card-dark": "0 10px 30px -8px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(216, 180, 254, 0.08)",
        float: "0 12px 32px -6px rgba(79, 70, 229, 0.34)",
      },
      borderRadius: {
        "2xl": "1.125rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
