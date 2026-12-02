/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#110D0A", 900: "#17120E", 800: "#251C15", 700: "#35281E" },
        accent: { DEFAULT: "#D9A66B", soft: "#EBCB9F" },
        violet: { glow: "#C77B58" },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
