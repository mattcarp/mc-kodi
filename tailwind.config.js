module.exports = {
  content: [
    './public/index.html',
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#330df2",
        "background-light": "#f6f5f8",
        "background-dark": "#131022",
        "surface-dark": "#1d1834",
        "border-dark": "#292249",
        "input-border": "#3a3168",
        "text-secondary": "#9a90cb",
        "log-bg": "#0c0a1a",
        "log-text-success": "#6ee7b7",
        "log-text-error": "#fca5a5",
        "log-text-info": "#93c5fd",
        "log-text-warn": "#fcd34d",
      },
      fontFamily: {
        "display": ["Spline Sans", "sans-serif"],
        "mono": ["Roboto Mono", "monospace"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
