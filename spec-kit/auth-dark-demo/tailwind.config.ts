import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-border": "var(--card-border)",
        input: "var(--input)",
        "input-border": "var(--input-border)",
        primary: "var(--primary)",
        "primary-hover": "var(--primary-hover)",
        error: "var(--error)",
      },
    },
  },
  plugins: [],
};

export default config;
