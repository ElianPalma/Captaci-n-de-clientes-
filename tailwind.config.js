/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './gracias/index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#0c1a12', surface: '#13261b', gold: '#c9a45c', leaf: '#3f9e36', mist: '#b9c8bd', paper: '#f3f6f1' },
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        display: ['"Exo 2 Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
