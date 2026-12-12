export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['"Barlow Condensed"', 'sans-serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: { volt: '#D4F23C', ink: '#12161C' },
    },
  },
  plugins: [],
}