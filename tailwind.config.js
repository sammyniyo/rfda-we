/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        rfda: {
          green: "#1E6F43",
          darkGreen: "#0F3D2A",
          teal: "#0D4F4F",
          tealDark: "#083838",
          navHover: "#E8DCC8",
          navActive: "#C4A574",
          gold: "#F4C430",
          brown: "#8B5A2B",
          blue: "#1E4ED8",
          light: "#F7F9F8",
          dark: "#0B1F16",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "DM Sans", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(27, 111, 67, 0.08), 0 8px 16px -6px rgba(11, 31, 22, 0.04)",
        card: "0 1px 3px rgba(11, 31, 22, 0.06), 0 8px 24px -4px rgba(11, 31, 22, 0.08)",
        cardHover:
          "0 4px 12px rgba(27, 111, 67, 0.06), 0 16px 40px -8px rgba(11, 31, 22, 0.12)",
        elevated:
          "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 20px -5px rgba(0, 0, 0, 0.08)",
        "elevated-lg":
          "0 10px 25px -5px rgba(0, 0, 0, 0.06), 0 20px 40px -10px rgba(0, 0, 0, 0.08)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(30, 111, 67, 0.06) 0%, rgba(247, 249, 248, 1) 40%, rgba(244, 196, 48, 0.04) 100%)",
        "hero-card":
          "linear-gradient(160deg, rgba(30, 111, 67, 0.08) 0%, rgba(230, 245, 235, 0.9) 50%, rgba(247, 249, 248, 1) 100%)",
        "cta-gradient": "linear-gradient(135deg, #1E6F43 0%, #0F3D2A 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
