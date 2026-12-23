/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chocolate: {
          50: '#fdf8f6',
          100: '#f9ede8',
          200: '#f2d9cf',
          300: '#e8bfae',
          400: '#d99a82',
          500: '#c97a5e',
          600: '#b85d44',
          700: '#9c4836',
          800: '#7f3c30',
          900: '#66332b',
          950: '#361814',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf0e0',
          300: '#f5e1c4',
          400: '#edc99a',
          500: '#e3b073',
          600: '#d49558',
          700: '#b87645',
          800: '#955e3b',
          900: '#784d33',
          950: '#402819',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
