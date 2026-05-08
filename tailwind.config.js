/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#FDFBF7', 100: '#FAF7F0', 200: '#F5EFE0', 300: '#EDE3CC' },
        gold: { 400: '#D4AF7A', 500: '#C9A052', 600: '#A8822E' },
        terra: { 400: '#C4856A', 500: '#B06B50', 600: '#8E5240' },
        charcoal: { 700: '#3D3530', 800: '#2A2320', 900: '#1A1410' },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'serif'],
      },
    },
  },
  plugins: [],
};
