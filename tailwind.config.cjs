/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        neon: {
          cyan: '#00FFFF',
          blue: '#00D4FF',
          purple: '#A855F7',
          magenta: '#FF006E',
          pink: '#FF2A6D',
          green: '#00FF88',
          orange: '#FF6B35',
          yellow: '#FFD60A',
        },
        gaming: {
          cyan: '#00FFFF',
          purple: '#A855F7',
          magenta: '#FF006E',
          green: '#00FF88',
        },
        dark: {
          100: '#0A0E27',
          200: '#151930',
          250: '#1A0B2E',
          300: '#0F1729',
          400: '#0A1120',
          500: '#050B18',
        }
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'rajdhani': ['Rajdhani', 'sans-serif'],
        'exo': ['Exo 2', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-in': 'slide-in 0.3s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'bounce-gentle': 'bounce-gentle 2s infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 5px #00f3ff, 0 0 10px #00f3ff, 0 0 15px #00f3ff',
            transform: 'scale(1)'
          },
          '50%': {
            boxShadow: '0 0 10px #00f3ff, 0 0 20px #00f3ff, 0 0 30px #00f3ff',
            transform: 'scale(1.02)'
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px #00f3ff, 0 0 10px #00f3ff' },
          '100%': { boxShadow: '0 0 10px #00f3ff, 0 0 20px #00f3ff, 0 0 30px #00f3ff' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'bounce-gentle': {
          '0%, 100%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)'
          },
          '50%': {
            transform: 'translateY(-5px)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)'
          },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'neon-gradient': 'linear-gradient(45deg, #00FFFF, #A855F7, #FF006E, #00FF88)',
        'gaming-gradient': 'linear-gradient(135deg, #00FFFF 0%, #A855F7 50%, #FF006E 100%)',
        'cyber-gradient': 'linear-gradient(90deg, #00FFFF 0%, #00FF88 100%)',
        'dark-gradient': 'linear-gradient(135deg, #0A0E27 0%, #151930 50%, #1A0B2E 100%)',
        'void-gradient': 'linear-gradient(180deg, #050B18 0%, #0A0E27 100%)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      screens: {
        '3xl': '1600px',
      },
      boxShadow: {
        'neon': '0 0 10px theme(colors.neon.cyan), 0 0 20px theme(colors.neon.cyan), 0 0 30px theme(colors.neon.cyan)',
        'neon-lg': '0 0 20px theme(colors.neon.cyan), 0 0 40px theme(colors.neon.cyan), 0 0 60px theme(colors.neon.cyan)',
        'neon-cyan': '0 0 10px theme(colors.gaming.cyan), 0 0 20px theme(colors.gaming.cyan)',
        'neon-purple': '0 0 10px theme(colors.gaming.purple), 0 0 20px theme(colors.gaming.purple)',
        'neon-magenta': '0 0 10px theme(colors.gaming.magenta), 0 0 20px theme(colors.gaming.magenta)',
        'neon-green': '0 0 10px theme(colors.gaming.green), 0 0 20px theme(colors.gaming.green)',
        'inner-neon': 'inset 0 0 15px theme(colors.neon.cyan)',
        'glow-sm': '0 0 5px rgba(0, 255, 255, 0.5), 0 0 10px rgba(0, 255, 255, 0.3)',
        'glow-md': '0 0 10px rgba(0, 255, 255, 0.6), 0 0 20px rgba(0, 255, 255, 0.4)',
        'glow-lg': '0 0 20px rgba(0, 255, 255, 0.7), 0 0 40px rgba(0, 255, 255, 0.5)',
      },
      backdropBlur: {
        'ultra': '40px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}