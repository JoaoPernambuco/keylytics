import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial Keylytics (Brand Book §9)
        // Azul Principal oficial: #0B1F3A
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#F2F5F9",
          100: "#E2E8F0",
          200: "#C4D0E0",
          300: "#93A6C2",
          400: "#5C769B",
          500: "#33517B",
          600: "#1E3A63",
          700: "#132C4E",
          800: "#0F2643",
          900: "#0B1F3A",
          950: "#07172C",
        },
        // Azul eléctrico del isotipo (acento derivado del logo)
        electric: {
          DEFAULT: "#1D4ED8",
          50: "#EEF3FE",
          100: "#D9E4FD",
          200: "#B3C9FB",
          300: "#84A6F7",
          400: "#5580F0",
          500: "#2F5CE6",
          600: "#1D4ED8",
          700: "#1B40B5",
          800: "#1B3893",
          900: "#1B3175",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,31,58,0.04), 0 8px 24px rgba(11,31,58,0.06)",
        "soft-lg": "0 2px 4px rgba(11,31,58,0.05), 0 16px 48px rgba(11,31,58,0.08)",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "dash": {
          to: { strokeDashoffset: "0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
