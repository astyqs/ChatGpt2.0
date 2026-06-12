/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        darkBg: "#0B0F19",
        darkCard: "#131C2E",
        accentNeon: "#38BDF8"
      }
    },
  },
  plugins: [],
}