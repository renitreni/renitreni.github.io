import type { Config } from "tailwindcss";
const withMT = require("@material-tailwind/react/utils/withMT");

const config: Config = withMT({
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gh: {
          bg: "#0d1117",
          surface: "#161b22",
          surface2: "#21262d",
          border: "#30363d",
          text: "#e6edf3",
          muted: "#8b949e",
          green: "#3fb950",
          greendim: "#238636",
          blue: "#58a6ff",
          purple: "#a371f7",
          orange: "#f0883e",
          yellow: "#d29922",
        },
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
});

export default config;
