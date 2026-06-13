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
        brand: {
          50: "#ecfdf3",
          100: "#d1fae0",
          200: "#a7f3c6",
          300: "#6ee7a7",
          400: "#34d27f",
          500: "#22b573", // primary green
          600: "#16a05f",
          700: "#128050",
          800: "#0f6340",
          900: "#0c3d2c",
        },
        ink: {
          DEFAULT: "#0f1b2d",
          soft: "#1f2a3d",
          muted: "#6b7280",
        },
        footer: "#0b2e26",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(15, 27, 45, 0.06)",
        card: "0 8px 30px rgba(15, 27, 45, 0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
