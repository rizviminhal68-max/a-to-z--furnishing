/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#172B3A",
          50: "#F1F5F8",
          100: "#DEE8EF",
          600: "#1F3A4D",
          700: "#1B3244",
          800: "#172B3A",
          900: "#10212D",
          950: "#0B1922",
        },
        orange: {
          DEFAULT: "#F4A340",
          50: "#FEF7EC",
          100: "#FCEBCF",
          200: "#F8D59B",
          400: "#F6B562",
          500: "#F4A340",
          600: "#E08E22",
          700: "#C27716",
        },
        ink: "#202833",
        muted: "#687582",
        mist: "#F5F7F9",
        whatsapp: "#0F7B47",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px -24px rgba(16, 33, 45, 0.28)",
        card: "0 1px 2px rgba(16, 33, 45, 0.04), 0 12px 30px -18px rgba(16, 33, 45, 0.16)",
        lift: "0 24px 55px -26px rgba(16, 33, 45, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
