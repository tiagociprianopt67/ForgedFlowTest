export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forge: {
          black: "#070707",
          charcoal: "#101111",
          graphite: "#1b1c1b",
          steel: "#a8aca5",
          mist: "#f4f1ea",
          bronze: "#b88a4a",
          gold: "#d7b46a",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        bronze: "0 0 40px rgba(184, 138, 74, 0.18)",
        panel: "0 22px 80px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};
