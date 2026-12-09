module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { brand: "#DB4444", soft: "#F5F5F5", green2: "#00FF66" },
      fontFamily: { poppins: ["var(--font-poppins)", "sans-serif"] },
      maxWidth: { page: "1170px" },
    },
  },
  plugins: [],
};
