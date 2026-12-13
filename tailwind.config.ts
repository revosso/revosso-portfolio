import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        rv: {
          bg: "rgb(var(--rv-bg) / <alpha-value>)",
          surface: "rgb(var(--rv-surface) / <alpha-value>)",
          "surface-raised": "rgb(var(--rv-surface-raised) / <alpha-value>)",
          tint: "rgb(var(--rv-tint) / <alpha-value>)",
          "tint-strong": "rgb(var(--rv-tint-strong) / <alpha-value>)",
          ink: "rgb(var(--rv-ink) / <alpha-value>)",
          "ink-raised": "rgb(var(--rv-ink-raised) / <alpha-value>)",
          chrome: "rgb(var(--rv-chrome) / <alpha-value>)",
          border: "rgb(var(--rv-border) / <alpha-value>)",
          text: "rgb(var(--rv-text) / <alpha-value>)",
          muted: "rgb(var(--rv-muted) / <alpha-value>)",
          accent: "rgb(var(--rv-accent) / <alpha-value>)",
          "accent-fill": "rgb(var(--rv-accent-fill) / <alpha-value>)",
          "accent-fill-hover": "rgb(var(--rv-accent-fill-hover) / <alpha-value>)",
          "on-accent": "rgb(var(--rv-on-accent) / <alpha-value>)",
          "logo-tile": "rgb(var(--rv-logo-tile) / <alpha-value>)",
          bezel: "rgb(var(--rv-bezel) / <alpha-value>)",
          scrim: "var(--rv-scrim)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        rv: "8px",
        "rv-frame": "12px",
      },
      boxShadow: {
        "rv-frame": "var(--rv-shadow-frame)",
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
} satisfies Config

export default config
