/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f2',
          100: '#ffe4e6',
          500: '#e31b23',
          600: '#d1181a',
          700: '#b31218',
        },
        accent: '#f7f7f7',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(30, 41, 59, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
