/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6EE",
        champagne: "#F1E7D6",
        sand: "#DCCBB0",
        gold: "#B08D57",
        // Primary. 8:1 on ivory, 7:1 under champagne text.
        brand: "#1A4496",
        // Headings and pressed or hovered primary.
        navy: "#12295A",
        ink: "#2B2F36",
        stone: "#565A61",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: { site: "80rem", prose: "42rem" },
    },
  },
  plugins: [],
};

export default config;
