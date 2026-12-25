/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Raleway', 'Chivo', 'Inter', 'system-ui', 'sans-serif'],
        zalando: ['"Zalando Sans Expanded"', 'sans-serif'],
        raleway: ['"Raleway"', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#000000',
          light: '#0B0B0B', // Near-black for cards
        },
        accent: {
          DEFAULT: '#22c55e', // Green-500 equivalent
          hover: '#16a34a', // Green-600
          glow: '#4ade80',  // Green-400 for glows
        },
        gray: {
          800: '#1f2937',
          900: '#111827',
        }
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
