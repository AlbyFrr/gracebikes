/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        carbon: "#070a0f",
        graphite: "#0d121a",
        steel: "#aeb8c6",
        titanium: "#e5ebf3",
        piston: "#f4b860",
        brake: "#ef4444",
        blueprint: "#57c7ff",
      },
      boxShadow: {
        machine: "0 28px 80px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.08)",
        trim: "inset 0 1px 0 rgba(255,255,255,.14), inset 0 -1px 0 rgba(0,0,0,.4)",
      },
    },
  },
  plugins: [],
};
