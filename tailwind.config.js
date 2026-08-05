/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effcf9',
          100: '#d7f7f0',
          200: '#b2eee2',
          300: '#7fe0cf',
          400: '#49c9b5',
          500: '#25ad9a',
          600: '#188b7e',
          700: '#176f67',
          800: '#175a54',
          900: '#174b47'
        },
        sand: '#f8f4ec'
      },
      boxShadow: {
        soft: '0 20px 50px rgba(15, 118, 110, 0.12)'
      }
    }
  },
  plugins: []
}
