/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 22px rgba(34, 211, 238, 0.18)",
        amberGlow: "0 0 24px rgba(245, 158, 11, 0.18)",
        dangerGlow: "0 0 24px rgba(248, 113, 113, 0.18)",
      },
      backgroundImage: {
        "star-grid":
          "radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.08) 0 1px, transparent 2px), radial-gradient(circle at 70% 35%, rgba(245, 158, 11, 0.08) 0 1px, transparent 2px), linear-gradient(135deg, #06070b 0%, #101018 52%, #090b0f 100%)",
      },
    },
  },
  plugins: [],
};
