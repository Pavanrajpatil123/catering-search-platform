/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf7ff",
          100: "#d8edff",
          200: "#b9dfff",
          300: "#88c9ff",
          400: "#4ba8ff",
          500: "#1c83f6",
          600: "#1168d3",
          700: "#1055ab",
          800: "#124a8d",
          900: "#153f74",
        },
      },
      boxShadow: {
        soft: "0 12px 30px rgba(15, 23, 42, 0.08)",
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 8% 0%, rgba(28, 131, 246, 0.08), transparent 30%), radial-gradient(circle at 100% 0%, rgba(15, 23, 42, 0.06), transparent 28%)",
      },
    },
  },
  plugins: [],
};
