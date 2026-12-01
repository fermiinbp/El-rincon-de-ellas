/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        crema: { DEFAULT: "#f4ead8", claro: "#faf4e8", oscuro: "#e8d9bd" },
        burdeos: { DEFAULT: "#3d4220", claro: "#545b2e", oscuro: "#2a2e16" },
        oliva: { DEFAULT: "#5b6331", claro: "#7a8445", oscuro: "#3d4220" },
        tinta: "#2b1d16",
        mostaza: "#c8962e",
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        mano: ['"Caveat"', "cursive"],
        sans: ['"Karla Variable"', "system-ui", "sans-serif"],
      },
      keyframes: {
        girar: { to: { transform: "rotate(360deg)" } },
        flotar: {
          "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" },
          "50%": { transform: "translateY(-6px) rotate(var(--r,0deg))" },
        },
      },
      animation: {
        girar: "girar 28s linear infinite",
        flotar: "flotar 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
