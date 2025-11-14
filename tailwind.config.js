/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Unmind-inspired professional colors
        primary: {
          50: '#f8fafc',
          900: '#0f172a'
        },
        // Intellect-inspired soft pastels
        accent: {
          50: '#eef2ff',
          600: '#4f46e5'
        }
      }
    },
  },
  plugins: [],
}