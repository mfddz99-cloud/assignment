/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        ink: '#132238',
        sand: '#f6f2e8',
        sun: '#f2b64a',
        teal: '#147d76',
        coral: '#ea6b5f',
      },
      boxShadow: {
        float: '0 18px 38px -18px rgba(19, 34, 56, 0.35)',
      },
    },
  },
  plugins: [],
}

