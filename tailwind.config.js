/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryStart: '#4F46E5',
        primaryEnd: '#06B6D4',
        gold: '#F59E0B'
      }
    },
  },
  plugins: [],
}
