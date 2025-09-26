import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", "[data-theme='dark']"],
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.css",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/pages/**/*.{js,jsx,ts,tsx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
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
        
        /* Engineering Canvas Colors */
        canvas: {
          bg: "hsl(var(--canvas-bg))",
          grid: "hsl(var(--canvas-grid))",
          accent: "hsl(var(--canvas-accent))",
        },
        
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          glow: "hsl(var(--primary-glow))",
          dim: "hsl(var(--primary-dim))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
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
      },
      
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary-glow)) 100%), radial-gradient(farthest-corner at 50% 50%, hsl(var(--primary) / 0.3) 0%, transparent 70%)',
        'gradient-canvas': 'linear-gradient(to bottom, hsl(var(--canvas-bg) / 0.9) 0%, hsl(var(--canvas-accent) / 0.9) 100%), repeating-linear-gradient(to right, hsl(var(--canvas-grid) / 0.08) 0px, hsl(var(--canvas-grid) / 0.08) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(to bottom, hsl(var(--canvas-grid) / 0.08) 0px, hsl(var(--canvas-grid) / 0.08) 1px, transparent 1px, transparent 40px)',
        'gradient-panel': 'linear-gradient(180deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%), radial-gradient(farthest-corner at 0% 0%, hsl(var(--primary) / 0.1) 0%, transparent 70%)',
        'gradient-glass': 'linear-gradient(45deg, hsl(var(--background) / 0.4) 0%, hsl(var(--background) / 0.1) 100%), linear-gradient(to right, hsl(var(--primary) / 0.1) 0%, transparent 100%)',
        'gradient-sidebar': 'radial-gradient(circle at top right, hsl(var(--primary) / 0.1) 0%, transparent 60%), linear-gradient(to bottom, hsl(var(--background) / 0.8) 0%, hsl(var(--background) / 0.4) 100%)',
      },
      
      boxShadow: {
        'primary': '0 8px 24px -4px hsl(var(--primary) / 0.3), 0 2px 8px -2px hsl(var(--primary) / 0.2)',
        'panel': '0 12px 24px -6px hsl(var(--background)), 0 0 0 1px hsl(var(--border) / 0.1)',
        'glow': '0 0 32px -4px hsl(var(--primary) / 0.4), 0 0 12px -2px hsl(var(--primary) / 0.6), inset 0 0 12px -4px hsl(var(--primary) / 0.3)',
        'inner': 'inset 0 2px 6px 0 hsl(var(--background) / 0.7)',
        'glass': '0 4px 12px -2px hsl(var(--background) / 0.5), inset 0 0 0 1px hsl(var(--border) / 0.1)',
        'premium': '0 8px 32px -8px hsl(var(--primary) / 0.3), 0 4px 16px -4px hsl(var(--background)), inset 0 0 0 1px hsl(var(--border) / 0.1)',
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
        "glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(-4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-out": {
          from: { opacity: "1", transform: "translateY(0)" },
          to: { opacity: "0", transform: "translateY(4px)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "scale-out": {
          from: { opacity: "1", transform: "scale(1)" },
          to: { opacity: "0", transform: "scale(0.95)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-out": "fade-out 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-in": "scale-in 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-out": "scale-out 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
