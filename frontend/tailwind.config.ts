import type { Config } from "tailwindcss";

/**
 * Map a Home Assistant theme CSS variable to a Tailwind colour that supports
 * opacity modifiers (e.g. `bg-warn/10`) via color-mix, so tints follow the
 * active HA theme in both light and dark mode.
 */
const mix = (cssVar: string) =>
  `color-mix(in srgb, var(${cssVar}) calc(<alpha-value> * 100%), transparent)`;

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}", "./index.html"],
  corePlugins: {
    preflight: true, // Now fully safe inside our isolated Shadow DOM!
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--oh-font)"],
      },
      colors: {
        ha: {
          bg: mix("--ha-bg"),
          card: mix("--ha-card"),
          "card-subtle": mix("--ha-card-subtle"),
          border: mix("--ha-card-border"),
          divider: mix("--ha-divider"),
          primary: mix("--ha-primary"),
          text: mix("--ha-text-primary"),
          muted: mix("--ha-text-secondary"),
          success: mix("--oh-ok"),
          warning: mix("--oh-warn"),
          error: mix("--oh-fault"),
        },
        // Semantic status colours (the only accents allowed in components)
        ok: mix("--oh-ok"),
        warn: mix("--oh-warn"),
        fault: mix("--oh-fault"),
        info: mix("--oh-info"),
        border: mix("--ha-card-border"),
        input: mix("--ha-card-border"),
        ring: mix("--ha-primary"),
        background: mix("--ha-bg"),
        foreground: mix("--ha-text-primary"),
        primary: {
          DEFAULT: mix("--ha-primary"),
          foreground: "var(--text-primary-color, #ffffff)",
        },
        secondary: {
          DEFAULT: mix("--ha-card-subtle"),
          foreground: mix("--ha-text-primary"),
        },
        destructive: {
          DEFAULT: mix("--oh-fault"),
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: mix("--ha-card-subtle"),
          foreground: mix("--ha-text-secondary"),
        },
        accent: {
          DEFAULT: mix("--ha-card-subtle"),
          foreground: mix("--ha-text-primary"),
        },
        popover: {
          DEFAULT: mix("--ha-card"),
          foreground: mix("--ha-text-primary"),
        },
        card: {
          DEFAULT: mix("--ha-card"),
          foreground: mix("--ha-text-primary"),
        },
      },
      fontSize: {
        // 4-step type scale (12 / 14 / 16 / 20 px) — nothing smaller than 12px
        xs: ["12px", { lineHeight: "16px" }],
        sm: ["14px", { lineHeight: "20px" }],
        base: ["16px", { lineHeight: "24px" }],
        lg: ["20px", { lineHeight: "28px" }],
        xl: ["20px", { lineHeight: "28px" }],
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
