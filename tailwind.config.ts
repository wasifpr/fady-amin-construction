import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Strict Luxury Palette: Pure Black background + Gold, White, and Grey text ONLY
        brand: {
          canvas: "#0A0A0A", // Primary black background
          paper: "#111110", // Subtle elevated obsidian band
          white: "#F5F3EE", // Crisp warm white ink
          stone: "#151513", // Secondary charcoal surface
          ink: "#F5F3EE", // Primary text (warm white on black)
          black: "#0A0A0A",
          charcoal: "#161614",
          muted: "#9A9A95", // Accessible secondary grey text
          grey: "#7A7A75", // Subtle index / coordinate grey
          line: "rgba(255, 255, 255, 0.12)", // Hairline architectural divider
          bronze: "#C9A962", // Signature luxury gold accent
          bronzeLight: "#DFC88E", // Soft highlight gold
          bronzeDark: "#A88B48", // Deep gold
          bronzeSoft: "rgba(201, 169, 98, 0.12)",
          // Legacy aliases mapped strictly to gold/white/grey/black
          gold: "#C9A962",
          goldDark: "#A88B48",
          goldSoft: "rgba(201, 169, 98, 0.14)",
          amber: "#C9A962",
          amberHover: "#DFC88E",
        },
      },
      fontFamily: {
        serif: [
          "var(--font-serif)",
          "Cormorant Garamond",
          "Georgia",
          "serif",
        ],
        display: [
          "var(--font-serif)",
          "Cormorant Garamond",
          "Georgia",
          "serif",
        ],
        sans: [
          "var(--font-sans)",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "JetBrains Mono",
          "ui-monospace",
          "monospace",
        ],
        arabic: ["var(--font-arabic)", "Cairo", "Tahoma", "sans-serif"],
        arabicSerif: [
          "var(--font-arabic-serif)",
          "Cairo",
          "Amiri",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
