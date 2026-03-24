import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111111",
        secondary: "#FFFFFF",
        accent: "#FF3F6C",
        neutral: "#F5F5F6",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;
