import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // ─── Strict design-scale spacing — never use arbitrary values ──────────
    spacing: {
      px:    "1px",
      "0":   "0px",
      "1":   "4px",
      "1.5": "6px",
      "2":   "8px",
      "3":   "12px",
      "4":   "16px",
      "5":   "20px",
      "6":   "24px",
      "7":   "28px",
      "8":   "32px",
      "9":   "36px",
      "10":  "40px",
      "11":  "44px",
      "12":  "48px",
      "14":  "56px",
      "16":  "64px",
      "20":  "80px",
      "24":  "96px",
      "32":  "128px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", ...fontFamily.sans],
        serif: ["var(--font-lora)", "Georgia", "Times New Roman", "serif"],
        label: ["var(--font-lato)", ...fontFamily.sans],
      },
      // ─── Typography scale ─────────────────────────────────────────────────
      fontSize: {
        "6xl":  ["clamp(48px,7vw,96px)",   { lineHeight: "0.95", letterSpacing: "-0.04em",  fontWeight: "200" }],
        "5xl":  ["clamp(40px,5.5vw,72px)", { lineHeight: "1.02", letterSpacing: "-0.035em", fontWeight: "200" }],
        "4xl":  ["clamp(32px,4vw,56px)",   { lineHeight: "1.08", letterSpacing: "-0.03em",  fontWeight: "200" }],
        "3xl":  ["clamp(26px,3vw,40px)",   { lineHeight: "1.12", letterSpacing: "-0.025em" }],
        "2xl":  ["clamp(22px,2.5vw,32px)", { lineHeight: "1.2",  letterSpacing: "-0.02em"  }],
        "xl":   ["clamp(18px,2vw,24px)",   { lineHeight: "1.35", letterSpacing: "-0.015em" }],
        "lg":   ["18px", { lineHeight: "1.6",  letterSpacing: "-0.01em"  }],
        "base": ["17px", { lineHeight: "1.65", letterSpacing: "-0.01em"  }],
        "sm":   ["15px", { lineHeight: "1.6",  letterSpacing: "-0.005em" }],
        "xs":   ["13px", { lineHeight: "1.5"  }],
        "2xs":  ["11px", { lineHeight: "1.4",  letterSpacing: "0.08em"   }],
      },
      // ─── Color system ─────────────────────────────────────────────────────
      colors: {
        surface: {
          primary:   "#FFFFFF",
          secondary: "#F5F5F7",
          dark:      "#000000",
          hover:     "#FAFAFA",
        },
        ink: {
          primary:     "#1D1D1F",
          secondary:   "#6E6E73",
          tertiary:    "#AEAEB2",
          inverse:     "#FFFFFF",
          "inverse-2": "rgba(255,255,255,0.56)",
          "inverse-3": "rgba(255,255,255,0.28)",
        },
        accent: {
          DEFAULT: "#0071E3",
          hover:   "#0077ED",
        },
        status: {
          open: "#34C759",
        },
        // Landing page palette (Ollivere-inspired: cream, ink and one warm accent)
        cream:     "#F7F7EF",
        night:     "#252222",
        fog:       "#C9C8C3",
        mist:      "#BBBAB4",
        vermilion: "#E4572E",
        border: {
          light:  "rgba(0,0,0,0.08)",
          medium: "rgba(0,0,0,0.14)",
          dark:   "rgba(255,255,255,0.1)",
        },
      },
      // ─── Layout ───────────────────────────────────────────────────────────
      maxWidth: {
        content: "1040px",
      },
      // ─── CSS animation keyframes for SSR hero (no client JS required) ─────
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // Hero motif: the thread draws itself, nodes appear as it reaches them.
        draw: {
          "0%":   { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "fade-up-d0": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) 0.05s both",
        "fade-up-d1": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) 0.15s both",
        "fade-up-d2": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) 0.28s both",
        "fade-up-d3": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) 0.42s both",
        "fade-up-d4": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) 0.58s both",
        "fade-in-d0": "fade-in 0.5s ease 0.1s both",
        "draw-line": "draw 2.4s cubic-bezier(0.16,1,0.3,1) 0.5s both",
        "fade-in-node": "fade-in 0.4s ease both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
