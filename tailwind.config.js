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
          light: '#8fb1ff',
          DEFAULT: '#4f7fff',
          dark: '#3b5fcc',
        },
        secondary: {
          light: '#fde047',
          DEFAULT: '#eab308',
          dark: '#ca8a04',
        },
        accent: {
          light: '#f5d0fe',
          DEFAULT: '#d946ef',
          dark: '#a21caf',
        },
        soft: {
          blue: '#eef2ff',
          purple: '#f5f3ff',
          yellow: '#fffbeb',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}
