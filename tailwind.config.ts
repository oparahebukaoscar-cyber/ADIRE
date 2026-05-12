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
        elu: "#0A1128", // Deep Indigo
        aiye: "#B35D33", // Terracotta
        wura: "#C5A059", // Antique Gold
        raffia: "#F9F7F2", // Off-white Background
      },
      fontFamily: {
        editorial: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.05em",
        widest: "0.25em",
      },
    },
  },
  plugins: [],
};
export default config;
