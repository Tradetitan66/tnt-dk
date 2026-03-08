import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        product: {
          primary: "#ff2a2a",
          dark: "#0a0a0a",
          accent: "#ff4d4d",
        },
      },
    },
  },
  plugins: [],
};

export default config;
