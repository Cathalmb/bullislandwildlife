/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './src/views/**/*.njk'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Spectral', 'serif'],
        sans: ['Work Sans', 'sans-serif'],
      },
      colors: {
        forest: {
          DEFAULT: '#2c4631',
          dark: '#23362a',
        },
        sand: {
          DEFAULT: '#f3ede1',
          border: '#e0d7c4',
        },
        cream: {
          DEFAULT: '#faf6ee',
          border: '#e3d9c5',
        },
        ochre: {
          DEFAULT: '#b8893f',
          dark: '#a3792f',
        },
        gold: {
          DEFAULT: '#c8a35c',
          dark: '#d4b16e',
        },
        ink: {
          DEFAULT: '#33312a',
          soft: '#494538',
        },
      },
    },
  },
  plugins: [],
};
