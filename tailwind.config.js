/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-cormorant)'],
      },
      colors: {
        background: "#ede8e1",
        foreground: "#1A1A1A",
        primary: {
          DEFAULT: "#D4AF37", // Golden Yellow
          hover: "#B8962E",
        },
      }
    },
  },
  plugins: [require("@tailwindcss/typography")],
}