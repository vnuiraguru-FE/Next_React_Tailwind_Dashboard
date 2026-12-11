
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dashboard: {
          primary: "var(--dashboard-primary)",
          background: "var(--dashboard-background)",
          surface: "var(--dashboard-surface)",
          text: "var(--dashboard-text)",
          border: "var(--dashboard-border)"
        }
      }
    }
  },
  plugins: []
};
