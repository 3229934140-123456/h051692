/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: {
          DEFAULT: "#0A0A0F",
          secondary: "#12121C",
          tertiary: "#1F1B2E",
        },
        foreground: {
          DEFAULT: "#F8FAFC",
          muted: "#94A3B8",
          subtle: "#64748B",
        },
        primary: {
          DEFAULT: "#8B5CF6",
          hover: "#A78BFA",
          glow: "rgba(139, 92, 246, 0.4)",
        },
        accent: {
          gold: "#F59E0B",
          goldGlow: "rgba(245, 158, 11, 0.3)",
          success: "#10B981",
          warning: "#F59E0B",
          danger: "#EF4444",
          info: "#3B82F6",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          hover: "rgba(139, 92, 246, 0.3)",
        },
        glass: {
          DEFAULT: "rgba(31, 27, 46, 0.6)",
          hover: "rgba(31, 27, 46, 0.85)",
        },
        platform: {
          spotify: "#1DB954",
          netease: "#C20C0C",
          qq: "#12B7F5",
          apple: "#FA243C",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        sans: ["Noto Sans SC", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-primary": "0 0 30px rgba(139, 92, 246, 0.35)",
        "glow-gold": "0 0 20px rgba(245, 158, 11, 0.3)",
        "glow-card": "0 8px 32px rgba(0, 0, 0, 0.4)",
        "inner-glow": "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      },
      backgroundImage: {
        "gradient-radial":
          "radial-gradient(ellipse at top, rgba(139, 92, 246, 0.15) 0%, transparent 50%)",
        "gradient-primary":
          "linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)",
        "gradient-gold":
          "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
        "glass-texture":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(139, 92, 246, 0.6)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
