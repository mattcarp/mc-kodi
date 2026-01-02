
module.exports = {
  darkMode: "class",
  content: ["./public/**/*.html"],
  theme: {
      extend: {
          colors: {
              "primary": "#330df2",
              "primary-dark": "#2506b0",
              "background-light": "#f6f5f8",
              "background-dark": "#131023",
              "surface-dark": "#292249",
              "text-secondary": "#9a90cb",
              "panel-dark": "#1e183a",
          },
          fontFamily: {
              "display": ["Spline Sans", "sans-serif"],
              "body": ["Noto Sans", "sans-serif"],
          },
          borderRadius: {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "2xl": "1rem",
              "full": "9999px"
          },
      },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
