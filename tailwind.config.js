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
          DEFAULT: '#FF9EAA', // Soft Coral/Pink
          light: '#FFD1D9',
          dark: '#FF6B81',
        },
        secondary: {
          DEFAULT: '#A7F3D0', // Mint Green
          light: '#D1FAE5',
          dark: '#6EE7B7',
        },
        background: {
          DEFAULT: '#FFFDF9', // Warm Cream
          alt: '#FFF5F5',
        },
        text: {
          main: '#334155', // Slate 700
          light: '#64748B', // Slate 500
        }
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'], // Need to import this in CSS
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
