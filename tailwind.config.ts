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
        // "Monolith & Atelier" — Sun-drenched limestone & warm antique bronze palette
        brand: {
          canvas: "#F4F1EA", // Warm architectural limestone alabaster
          paper: "#FBF9F4", // Crisp sunlit ivory surface
          white: "#FBF9F4",
          stone: "#E8E3D8", // Soft travertine / plaster band
          ink: "#171614", // Deep warm obsidian ink
          black: "#171614",
          charcoal: "#1E1D1A",
          muted: "#656159", // High-contrast warm stone taupe
          grey: "#CFCAC0",
          line: "rgba(23, 22, 20, 0.14)", // Hairline blueprint drafting rules
          bronze: "#9E834E", // Burnished Egyptian sandstone / antique bronze accent
          bronzeLight: "#C7B284",
          bronzeSoft: "#EFE9DC",
          // Legacy semantic aliases harmonized cleanly to bronze/stone
          gold: "#9E834E",
          goldDark: "#7C6539",
          goldSoft: "#EFE9DC",
          amber: "#9E834E",
          amberHover: "#7C6539",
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
          "Amiri",
          "Cairo",
          "Georgia",
          "serif",
        ],
      },
      letterSpacing: {
        editorial: "-0.03em",
        architect: "0.18em",
        micro: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
