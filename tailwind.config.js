/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#002B49', // Deep Corporate Blue
          light: '#00406C',
          dark: '#001829',
        },
        secondary: {
          DEFAULT: '#64748B', // Steel Grey
          light: '#94A3B8',
          dark: '#334155',
        },
        accent: {
          DEFAULT: '#D4AF37', // Premium Gold
          light: '#F4CF57',
          dark: '#B49326',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
