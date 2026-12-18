/** @type {import('tailwindcss').Config} */
// Colores desde variables CSS globales (src/styles/theme.css).
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: v("ink"),
        paper: v("paper"),
        sand: v("sand"),
        card: v("card"),
        clay: v("clay"),
        ember: v("ember"),
        sage: v("sage"),
        line: v("line"),
        muted: v("muted"),
      },
      fontFamily: {
        display: ["Inter Tight", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
      letterSpacing: { tightest: "-0.045em" },
      transitionTimingFunction: { soft: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
