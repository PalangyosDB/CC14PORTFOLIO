/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        'portfolio-dark':    '#0d0d14',
        'portfolio-surface': '#13131e',
        'portfolio-border':  '#1e1e2e',
        'portfolio-text':    '#e8e6e0',
        'portfolio-muted':   '#8884a0',
        'portfolio-gold':    '#d4a853',
      },
    },
  },
  plugins: [],
};
