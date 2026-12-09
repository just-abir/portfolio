import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0d12", surface: "#12151d", surface2: "#191d27",
        ink: "#f4f5f7", muted: "#969eae", accent: "#b8f36b", sky: "#8bd4ff",
        line: "rgba(255,255,255,.10)",
      },
      fontFamily: { sans: ["var(--font-manrope)", "sans-serif"], mono: ["var(--font-mono)", "monospace"] },
      borderRadius: { card: "22px" },
    },
  },
  plugins: [],
};
export default config;
