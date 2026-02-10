/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'aula-green': '#4CAF50',
        'aula-orange': '#FFA756',
        'aula-beige': '#FAF5F0',
        'aula-gray': '#F2F2F2',
        'aula-mint': '#81C784',
        'aula-red': '#E57373',
        'aula-dark': '#333333',
        'aula-medium': '#666666',
      },
      fontFamily: {
        'heading': ['Merriweather', 'serif'],
        'body': ['Open Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}