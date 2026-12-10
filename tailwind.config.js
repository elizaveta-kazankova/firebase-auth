const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [join(__dirname, 'app/**/*.{ts,tsx}'), join(__dirname, 'libs/**/*.{ts,tsx}')],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#569ee2',
        'brand-primary-hover': '#3391fe',
        'brand-secondary': '#b6393a',
        'text-primary': '#181818',
        'text-secondary': '#7e858a',
        'background-primary': '#f3f5f7',
        'background-secondary': '#ffffff',
        'background-tertiary': '#f1f2f4',
        'status-danger': '#d83a4a',
      },
    },
  },
  plugins: [],
};