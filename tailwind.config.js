/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0A0705",
          secondary: "#160E0A",
        },
        card: "#1F1712",
        blue: {
          main: "#DC2626",
          accent: "#F97316",
          hover: "#FB923C",
        },
        text: {
          primary: "#F8FAFC",
          secondary: "#A8A29E",
        },
        borderBlue: "rgba(249,115,22,.18)",
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(249,115,22,.25)",
        glowSm: "0 0 20px rgba(249,115,22,.18)",
        card: "0 8px 32px rgba(0,0,0,.4)",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(249,115,22,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,.03) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(220,38,38,.08), transparent 50%)",
        vignette:
          "radial-gradient(ellipse at 50% 40%, transparent 35%, #0A0705 88%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        floatParticle: {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-120vh) translateX(20px)", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scan: {
          "0%": { top: "-10%" },
          "100%": { top: "110%" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        floatParticle: "floatParticle linear infinite",
        blink: "blink 1s step-start infinite",
        shimmer: "shimmer 2.5s linear infinite",
        scan: "scan 5s linear infinite",
      },
    },
  },
  plugins: [],
};
