import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      colors: {
        ink: "#17233C",
        pink: "#E91E63",
        teal: "#1F8F99", // darker than the logo teal so text and lines pass contrast
        "teal-logo": "#2FA9B4",
        yellow: "#FFC93C",
        bench: "#E6ECE6",
        grid: "#CFD9D1",
        muted: "#3A465C",
        line: "#DCE3DC",
        dark: "#17233C",
      },
      boxShadow: {
        print: "0 14px 32px rgba(23,35,60,.18)",
        press: "0 4px 0 #17233C",
      },
    },
  },
};
export default config;
