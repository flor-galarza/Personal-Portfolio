import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        orbit: "orbit calc(var(--duration)*1s) linear infinite",
        gradient: "gradient 8s linear infinite",
      },
      keyframes: {
        orbit: {
          "0%": {
            transform:
              "rotate(calc(var(--angle)*1deg)) translateY(calc(var(--radius)*1px)) rotate(calc(var(--angle)*-1deg))",
          },
          "100%": {
            transform:
              "rotate(calc(var(--angle)*1deg + 360deg)) translateY(calc(var(--radius)*1px)) rotate(calc(var(--angle)*-1deg - 360deg))",
          },
        },
        gradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      screens: {
        mdplus: "1040px",
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            background: "#fdfafc",
            foreground: "#2c222e",
            primary: {
              100: "#f3e8ff",
              300: "#c084fc",
              500: "#9d6b99",
              DEFAULT: "#9d6b99",
              foreground: "#ffffff",
            },
            secondary: {
              100: "#fce7f3",
              300: "#f472b6",
              500: "#c97b84",
              DEFAULT: "#c97b84",
              foreground: "#ffffff",
            },
          },
        },
        dark: {
          colors: {
            background: "#171219",
            foreground: "#f5eef6",
            primary: {
              100: "#3b2740",
              300: "#d8b4fe",
              500: "#c792ea",
              DEFAULT: "#c792ea",
              foreground: "#171219",
            },
            secondary: {
              100: "#42242c",
              300: "#fda4af",
              500: "#e39ca5",
              DEFAULT: "#e39ca5",
              foreground: "#171219",
            },
          },
        },
      },
    }),
  ],
};
