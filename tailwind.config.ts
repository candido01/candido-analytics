
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF63",
          light: "#F2D58A",
          dark: "#9B7738"
        },
        dark: {
          DEFAULT: "#090B0D",
          panel: "#12161A",
          card: "#181E23"
        }
      }
    }
  },
  plugins: []
};

export default config;
