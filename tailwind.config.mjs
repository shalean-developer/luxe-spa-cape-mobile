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
        // Darkened gold for text: 5.4:1 on ivory.
        bronze: "#7D5E2E",
        charcoal: "#262321",
        ink: "#2F2B28",
        stone: "#5F574E",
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
