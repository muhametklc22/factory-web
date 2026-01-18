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
          DEFAULT: 'var(--color-primary, #111827)', // Dynamic or Fallback Deep Charcoal
          light: 'var(--color-primary-light, #1f2937)',
          dark: 'var(--color-primary-dark, #030712)',
        },
        secondary: {
          DEFAULT: '#374151',
          light: '#4b5563',
          dark: '#111827',
        },
        accent: {
          DEFAULT: 'var(--color-accent, #c2a16d)', // Dynamic or Fallback Gold
          light: 'var(--color-accent-light, #d4bc91)',
          dark: 'var(--color-accent-dark, #a6824b)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
      }
    },
  },
  plugins: [],
}
