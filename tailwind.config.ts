import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        onyx: "#050503",
        charcoal: "#0f0e0c",
        surface: "#1c1a17",
        gold: "#b8965c",
        "gold-bright": "#d4ae78",
        "gold-pale": "#f0e0c0",
        ivory: "#f2ede5",
        "ivory-dim": "#7a7670",
        "border-gold": "rgba(184,150,92,0.2)",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        jost: ["var(--font-jost)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        "ultra": "0.4em",
        "wide-xl": "0.25em",
      },
    },
  },
  plugins: [],
};
export default config;
