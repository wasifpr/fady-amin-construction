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
        // Structure Consulting Engineers-inspired refined light architectural palette
        brand: {
          gold: "#B9B36D", // Signature muted architectural brass-gold
          goldDark: "#9d9756",
          goldSoft: "#e7e4cd",
          amber: "#B9B36D", // Alias kept so any shared utility harmonizes seamlessly
          amberHover: "#9d9756",
          black: "#000000", // Crisp true architectural black
          charcoal: "#141414", // Deep slate-black for contrast blocks
          ink: "#0a0a0a",
          canvas: "#F5F5F5", // Airy light architectural grey canvas
          paper: "#F5F5F5",
          stone: "#ECECE9", // Soft secondary tonal surface
          white: "#FFFFFF",
          grey: "#BEBEBE", // Architectural hairline grey
          line: "#DCDCD8", // Crisp subtle borders
          muted: "#575752", // High-contrast readable body grey
        },
      },
      fontFamily: {
        display: [
          "var(--font-sans)",
          "DM Sans",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        sans: [
          "var(--font-sans)",
          "DM Sans",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "IBM Plex Mono",
          "ui-monospace",
          "monospace",
        ],
        arabic: ["var(--font-arabic)", "Cairo", "Tahoma", "sans-serif"],
      },
      letterSpacing: {
        architect: "0.14em",
        tightDisplay: "-0.03em",
      },
    },
  },
  plugins: [],
};

export default config;
