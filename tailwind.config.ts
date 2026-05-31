import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        porcelain: "#F6F5F2",
        linen: "#EFECE6",
        mist: "#D9D9D6",
        graphite: "#2B2B31",
        ink: "#111111",
        champagne: "#C8A96B"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 30px 90px rgba(17, 17, 17, 0.10)",
        deep: "0 40px 120px rgba(17, 17, 17, 0.28)",
        editorial: "0 50px 140px rgba(17, 17, 17, 0.18)"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 1px 1px, rgba(17,17,17,0.08) 1px, transparent 0)"
      },
      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(34px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(1.08)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        }
      },
      animation: {
        reveal: "reveal 900ms cubic-bezier(.2,.8,.2,1) both",
        scaleIn: "scaleIn 1800ms cubic-bezier(.16,1,.3,1) both",
        floatSlow: "floatSlow 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
