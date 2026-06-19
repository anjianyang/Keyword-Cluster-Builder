import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        muted: "#667085"
      },
      boxShadow: {
        glow: "0 24px 70px rgba(79, 70, 229, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
