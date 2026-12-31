import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#f0f9ff", 500: "#0ea5e9", 600: "#0284c7", 900: "#0c4a6e" },
        surface: { 0: "#ffffff", 1: "#f8fafc", 2: "#e2e8f0" },
        text: { 1: "#0f172a", 2: "#475569", 3: "#94a3b8" },
        danger: "#dc2626",
        success: "#16a34a"
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      borderRadius: { sm: "0.375rem", md: "0.5rem", lg: "0.75rem" }
    }
  },
  plugins: []
};
export default config;
