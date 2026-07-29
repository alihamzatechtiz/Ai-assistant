import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00D4FF",
        secondary: "#7B61FF",
        tertiary: "#4ECDC4",
        "primary-light": "#33DFFF",
        "primary-container": "rgba(0,212,255,0.10)",
        "secondary-light": "#9B85FF",
        "secondary-container": "rgba(123,97,255,0.10)",
        "tertiary-light": "#A0E8E0",
        "tertiary-container": "rgba(78,205,196,0.10)",

        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",

        background: "#080E1E",
        "surface-low": "#0C1120",
        surface: "#101627",
        "surface-high": "#151C30",

        foreground: "#F0F2F8",
        muted: "#8B94B8",
        outline: "rgba(255,255,255,0.10)",
        "outline-variant": "rgba(255,255,255,0.04)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #00D4FF 0%, #7B61FF 55%, #4ECDC4 100%)",
        "glow-radial":
          "radial-gradient(circle at 50% 0%, rgba(0,212,255,0.18), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
