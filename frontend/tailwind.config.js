/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fbf7f0',
          200: '#efe2cf',
          500: '#d9b98d',
          700: '#b88f60',
          900: '#8f6a44'
        },
        accent: {
          DEFAULT: '#059669', /* green-600 like, calmer */
          600: '#047857',
          700: '#065f48'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [],
}