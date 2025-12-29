export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        jungle: {
          900: "#022c22", // Deep heavy green
          800: "#064e3b",
          700: "#065f46",
        },
        midnight: {
          900: "#020617", // Darkest blue
          800: "#0f172a",
        },
        gold: {
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706", // Antique gold
        },
      },
      fontFamily: {
        serif: ["Cinzel", "serif"],
        sans: ["Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
};
