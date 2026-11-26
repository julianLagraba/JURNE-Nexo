import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        lavanda: {
          palida: "#F4F5FD",
          pastel: "#EAE3F5",
        },
        "azul-hielo": "#E2E6FB",
        "gris-perla": "#ECEEF2",
        grafito: {
          DEFAULT: "#42474E",
          suave: "#6B7078",
          tenue: "#9AA0A8",
        },
        // Fondos semánticos suaves (texto siempre grafito).
        "verde-suave": "#E6F3EC",
        "ambar-suave": "#F6EEE1",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "system-ui", "sans-serif"],
        urbanist: ["var(--font-urbanist)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        control: "10px",
        card: "16px",
        panel: "22px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(66, 71, 78, 0.03), 0 6px 20px rgba(66, 71, 78, 0.06)",
        dialog:
          "0 8px 32px rgba(66, 71, 78, 0.14), 0 24px 80px rgba(66, 71, 78, 0.12)",
        pop: "0 2px 8px rgba(66, 71, 78, 0.08), 0 12px 32px rgba(66, 71, 78, 0.10)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in 180ms ease-out",
        "slide-up": "slide-up 220ms ease-out",
        "scale-in": "scale-in 200ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
