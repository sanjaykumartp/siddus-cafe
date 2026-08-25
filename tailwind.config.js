/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        peach: "#FBE0C4",
        peach2: "#F6CFA1",
        brown: "#5A3A22",
        brown2: "#7A4E2C",
        cream: "#FFF8EF",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
