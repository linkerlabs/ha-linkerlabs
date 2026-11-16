import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}", "./index.html"],
  corePlugins: {
    preflight: true, // Now fully safe inside our isolated Shadow DOM!
  },
  theme: {
    extend: {
      colors: {
        ha: {
          bg: "var(--ha-bg)",
          card: "var(--ha-card)",
          "card-subtle": "var(--ha-card-subtle)",
          border: "var(--ha-card-border)",
          primary: "var(--ha-primary)",
          text: "var(--ha-text-primary)",
          muted: "var(--ha-text-secondary)",
          success: "var(--ha-success)",
          warning: "var(--ha-warning)",
          error: "var(--ha-error)",
        },
        border: "var(--ha-card-border)",
        input: "var(--ha-card-border)",
        ring: "var(--ha-primary)",
        background: "var(--ha-bg)",
        foreground: "var(--ha-text-primary)",
        primary: {
          DEFAULT: "var(--ha-primary)",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "var(--ha-card-subtle)",
          foreground: "var(--ha-text-primary)",
        },
        destructive: {
          DEFAULT: "var(--ha-error)",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "var(--ha-card-subtle)",
          foreground: "var(--ha-text-secondary)",
        },
        accent: {
          DEFAULT: "var(--ha-card-subtle)",
          foreground: "var(--ha-text-primary)",
        },
        popover: {
          DEFAULT: "var(--ha-card)",
          foreground: "var(--ha-text-primary)",
        },
        card: {
          DEFAULT: "var(--ha-card)",
          foreground: "var(--ha-text-primary)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
