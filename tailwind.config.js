/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: {
            deep: '#080b11',
            card: '#0f1420',
            light: '#171e2e',
            border: '#1e293b',
          },
          cyan: {
            DEFAULT: '#06b6d4',
            light: '#22d3ee',
            glow: '#00f2fe',
          },
          gray: {
            light: '#f8fafc',
            text: '#94a3b8',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        drama: ['"Instrument Serif"', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
