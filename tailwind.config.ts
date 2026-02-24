import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cpac: {
          50: "#eef4ff",
          100: "#dce7ff",
          500: "#2f64dd",
          700: "#1f4ab5",
          900: "#0f2347"
        }
      },
      boxShadow: {
        soft: "0 8px 24px rgba(15, 35, 71, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
