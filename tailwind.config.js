/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "var(--brand)", dark: "var(--brand-dark)", soft: "var(--brand-soft)" },
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        surface: "var(--surface)",
        rose: "var(--rose)",
      },
      fontFamily: { sans: ["var(--font-sans)"] },
      boxShadow: { card: "0 2px 16px rgb(15 40 20 / 0.07)" },
    },
  },
  plugins: [],
}
