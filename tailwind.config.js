/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.html",
    "./src/partials/**/*.html",
    "./src/js/**/*.js",
  ],
  safelist: [
    'lg:translate-x-0',
    'lg:ml-64',
    '-translate-x-full',
    'fixed',
    'z-40',
    'w-64',
    'h-screen',
    'transition-transform',
    'bg-white/80',
    'dark:bg-dark-surface/80',
    'border-r'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        dark: {
          bg: '#0f172a',
          card: '#1e293b',
          border: '#334155',
          text: '#f1f5f9',
          muted: '#94a3b8'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
