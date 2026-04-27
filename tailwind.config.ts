import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // working garage palette — charcoal, asphalt, hi-vis
        coal:     "#0F0F0F",  // deepest matte black, hero/footer
        asphalt:  "#1A1A1A",  // primary background
        slate:    "#222222",  // secondary surfaces
        steel:    "#2A2A2A",  // tertiary surfaces / cards
        hairline: "#3A3A3A",  // hairline borders
        concrete: "#9A9A9A",  // muted body / dividers
        bone:     "#E8E6E2",  // off-white body text
        // single signal accent — safety orange
        hivis: {
          DEFAULT: "#FF6A00",  // hi-vis safety orange (more accurate than amber)
          hot:     "#FF8A1F",  // hover/lift
          deep:    "#CC5500",  // pressed/border
        },
        caution:  "#FFC107",  // sparingly used — caution yellow
      },
      fontFamily: {
        // heavy industrial display + stencil
        stencil: ['"Black Ops One"', '"Allerta Stencil"', "Impact", "sans-serif"],
        display: ["Anton", '"Bebas Neue"', "Impact", "sans-serif"],
        condensed: ['"Bebas Neue"', "Impact", "sans-serif"],
        // body utility sans
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        mono: ['"DM Mono"', '"JetBrains Mono"', "Menlo", "monospace"],
      },
      letterSpacing: {
        widest: "0.18em",
        ultra: "0.32em",
      },
      backgroundImage: {
        // diamond plate texture (very subtle)
        "diamond-plate":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><g fill='none' stroke='%23ffffff' stroke-opacity='0.04' stroke-width='1'><path d='M0 20 L20 0 M20 40 L40 20 M20 0 L40 20 M0 20 L20 40'/></g></svg>\")",
        // tire-tread blocks
        "tread":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='44' height='66' viewBox='0 0 44 66'><g fill='%23ffffff' fill-opacity='0.025'><rect x='2' y='2' width='18' height='28'/><rect x='24' y='34' width='18' height='28'/></g></svg>\")",
        // hazard stripes (diagonal black/orange)
        "hazard":
          "repeating-linear-gradient(45deg, #FF6A00 0 18px, #0F0F0F 18px 36px)",
        "hazard-fine":
          "repeating-linear-gradient(45deg, #FF6A00 0 8px, #0F0F0F 8px 16px)",
      },
      boxShadow: {
        // hard inset border (no soft drop shadows)
        "hard-orange": "inset 0 0 0 2px #FF6A00",
        "hard-bone":   "inset 0 0 0 1px #E8E6E2",
      },
      borderRadius: {
        // mostly sharp — but allow a small radius on buttons if needed
        DEFAULT: "0",
        none: "0",
        sm: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
