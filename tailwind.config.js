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
            background: "#faf7f1",
            foreground: "#40353a",
            content1: "#fffefa",
            content2: "#eee8df",
            primary: {
              100: "#f5e8eb",
              300: "#d2afb8",
              500: "#795562",
              DEFAULT: "#795562",
              foreground: "#ffffff",
            },
            secondary: {
              100: "#e8eee7",
              300: "#afc0ac",
              500: "#728575",
              DEFAULT: "#728575",
              foreground: "#ffffff",
            },
          },
        },
        dark: {
          colors: {
            background: "#202321",
            foreground: "#f3eee8",
            content1: "#2d322e",
            content2: "#373d37",
            primary: {
              100: "#44353b",
              300: "#bd96a1",
              500: "#d0aab6",
              DEFAULT: "#d0aab6",
              foreground: "#261d21",
            },
            secondary: {
              100: "#343f36",
              300: "#a8b99f",
              500: "#a8b99f",
              DEFAULT: "#a8b99f",
              foreground: "#1e261f",
            },
          },
        },
      },
    }),
  ],
};
